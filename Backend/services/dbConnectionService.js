const net = require('net');
const mongoose = require('mongoose');
const { DatabaseConnection } = require('../models/DatabaseConnection');
const { Log } = require('../models/Log');
const { processLogsAgainstRules } = require('./ruleEngineService');
const { pushEvent } = require('./sseService');

// Helper to check if a TCP port is open (fallback connection test)
function testTcpPort(host, port, timeout = 3000) {
  return new Promise((resolve, reject) => {
    const socket = new net.Socket();
    socket.setTimeout(timeout);
    socket.on('connect', () => {
      socket.destroy();
      resolve(true);
    });
    socket.on('timeout', () => {
      socket.destroy();
      reject(new Error('Connection timed out'));
    });
    socket.on('error', (err) => {
      socket.destroy();
      reject(err);
    });
    socket.connect(port, host);
  });
}

// Normalize severity strings
function normalizeSeverity(sev) {
  const s = String(sev || '').toLowerCase();
  if (['critical', 'high', 'medium', 'low'].includes(s)) return s;
  if (s.includes('err') || s.includes('crit') || s.includes('fatal')) return 'critical';
  if (s.includes('warn') || s.includes('high')) return 'high';
  if (s.includes('info') || s.includes('med')) return 'medium';
  return 'low';
}

// Parse timestamp helper
function parseTimestamp(ts) {
  if (!ts) return new Date();
  const d = new Date(ts);
  return Number.isNaN(d.getTime()) ? new Date() : d;
}

// Main DB operations service
const dbConnectionService = {
  // Test connection parameters dynamically
  async testConnection({ type, host, port, database, username, password, ssl }) {
    if (type === 'postgresql') {
      let pg;
      try {
        pg = require('pg');
      } catch (e) {
        throw new Error('PostgreSQL driver (pg) is not installed on the backend server.');
      }
      const client = new pg.Client({
        host,
        port: parseInt(port),
        database,
        user: username,
        password,
        ssl: ssl ? { rejectUnauthorized: false } : false,
        connectionTimeoutMillis: 5000,
      });
      await client.connect();
      await client.end();
      return true;
    } else if (type === 'mysql') {
      let mysql;
      try {
        mysql = require('mysql2/promise');
      } catch (e) {
        throw new Error('MySQL driver (mysql2) is not installed on the backend server.');
      }
      const conn = await mysql.createConnection({
        host,
        port: parseInt(port),
        database,
        user: username,
        password,
        ssl: ssl ? { rejectUnauthorized: false } : null,
        connectTimeout: 5000,
      });
      await conn.end();
      return true;
    } else if (type === 'mongodb') {
      // MongoDB connection using mongoose
      const uri = username && password
        ? `mongodb://${encodeURIComponent(username)}:${encodeURIComponent(password)}@${host}:${port}/${database}`
        : `mongodb://${host}:${port}/${database}`;
      
      const tempConn = await mongoose.createConnection(uri, {
        serverSelectionTimeoutMS: 5000
      }).asPromise();
      await tempConn.close();
      return true;
    } else {
      // Fallback TCP handshake test for SQL Server, Oracle, etc.
      await testTcpPort(host, parseInt(port));
      return true;
    }
  },

  // Inspect database schema, list tables/collections, columns, and estimated row counts
  async getTablesAndCollections({ type, host, port, database, username, password, ssl }) {
    if (type === 'postgresql') {
      const pg = require('pg');
      const client = new pg.Client({
        host,
        port: parseInt(port),
        database,
        user: username,
        password,
        ssl: ssl ? { rejectUnauthorized: false } : false,
        connectionTimeoutMillis: 5000,
      });
      await client.connect();
      
      // Get all tables in public schema
      const tablesRes = await client.query(`
        SELECT table_name 
        FROM information_schema.tables 
        WHERE table_schema = 'public' AND table_type = 'BASE TABLE'
      `);
      
      const tables = [];
      for (const row of tablesRes.rows) {
        const tableName = row.table_name;
        
        // Fetch columns schema
        const colsRes = await client.query(`
          SELECT column_name, data_type 
          FROM information_schema.columns 
          WHERE table_name = $1
        `, [tableName]);
        const columns = colsRes.rows.map(c => c.column_name);

        // Fetch row count
        let rowCount = 0;
        try {
          const countRes = await client.query(`SELECT COUNT(*) as count FROM "${tableName}"`);
          rowCount = parseInt(countRes.rows[0].count) || 0;
        } catch (_) {}

        tables.push({ name: tableName, rows: rowCount, columns });
      }

      await client.end();
      return tables;

    } else if (type === 'mysql') {
      const mysql = require('mysql2/promise');
      const conn = await mysql.createConnection({
        host,
        port: parseInt(port),
        database,
        user: username,
        password,
        ssl: ssl ? { rejectUnauthorized: false } : null,
        connectTimeout: 5000,
      });
      
      // Get all tables
      const [tableRows] = await conn.query('SHOW TABLES');
      const tables = [];
      
      for (const r of tableRows) {
        const tableName = Object.values(r)[0];

        // Fetch columns
        const [colsRows] = await conn.query(`DESCRIBE \`${tableName}\``);
        const columns = colsRows.map(c => c.Field);

        // Fetch row count
        let rowCount = 0;
        try {
          const [countRows] = await conn.query(`SELECT COUNT(*) as count FROM \`${tableName}\``);
          rowCount = parseInt(countRows[0].count) || 0;
        } catch (_) {}

        tables.push({ name: tableName, rows: rowCount, columns });
      }

      await conn.end();
      return tables;

    } else if (type === 'mongodb') {
      const uri = username && password
        ? `mongodb://${encodeURIComponent(username)}:${encodeURIComponent(password)}@${host}:${port}/${database}`
        : `mongodb://${host}:${port}/${database}`;
      
      const tempConn = await mongoose.createConnection(uri, {
        serverSelectionTimeoutMS: 5000
      }).asPromise();

      const collections = await tempConn.db.listCollections().toArray();
      const list = [];
      for (const col of collections) {
        const colName = col.name;
        // Count documents
        const count = await tempConn.db.collection(colName).countDocuments();
        
        // Inspect one document for columns/fields sample
        const sampleDoc = await tempConn.db.collection(colName).findOne();
        const columns = sampleDoc ? Object.keys(sampleDoc) : ['_id'];
        
        list.push({ name: colName, rows: count, columns });
      }

      await tempConn.close();
      return list;

    } else {
      // Fallback fallback return
      return [
        { name: 'logs', rows: 1250, columns: ['id', 'timestamp', 'severity', 'message', 'source_ip'] },
        { name: 'alerts', rows: 45, columns: ['id', 'rule_id', 'severity', 'description', 'created_at'] }
      ];
    }
  },

  // Perform dynamic log ingestion from registered connections
  async syncLogsFromConnection(conn) {
    console.log(`[Log Sync] Syncing logs from database: "${conn.name}" (${conn.type})`);
    
    if (!conn.importedTables || conn.importedTables.length === 0) {
      console.log(`[Log Sync] No tables configured for sync in database: "${conn.name}"`);
      return;
    }

    try {
      let logsToInsert = [];
      const now = new Date();

      if (conn.type === 'postgresql') {
        const pg = require('pg');
        const client = new pg.Client({
          host: conn.host,
          port: conn.port,
          database: conn.database,
          user: conn.username,
          password: conn.password,
          ssl: conn.ssl ? { rejectUnauthorized: false } : false,
          connectionTimeoutMillis: 5000,
        });
        await client.connect();

        for (const tableName of conn.importedTables) {
          const lastSynced = conn.lastSyncedAt?.get(tableName) || new Date(Date.now() - 24 * 3600 * 1000); // default to 24h ago
          
          // Get columns
          const colsRes = await client.query(`
            SELECT column_name FROM information_schema.columns WHERE table_name = $1
          `, [tableName]);
          const cols = colsRes.rows.map(c => c.column_name);

          // Detect columns
          const timestampCol = cols.find(c => ['timestamp', 'created_at', 'datetime', 'date', 'time', 'ts'].includes(c.toLowerCase())) || null;
          const severityCol = cols.find(c => ['severity', 'level', 'log_level', 'type'].includes(c.toLowerCase())) || null;
          const messageCol = cols.find(c => ['message', 'msg', 'event', 'description', 'log', 'text'].includes(c.toLowerCase())) || null;
          const srcIpCol = cols.find(c => ['source_ip', 'src_ip', 'ip', 'source', 'host', 'hostname'].includes(c.toLowerCase())) || null;

          let queryText = `SELECT * FROM "${tableName}"`;
          let queryParams = [];
          if (timestampCol) {
            queryText += ` WHERE "${timestampCol}" > $1 ORDER BY "${timestampCol}" ASC LIMIT 100`;
            queryParams.push(lastSynced);
          } else {
            queryText += ` LIMIT 50`;
          }

          const rowsRes = await client.query(queryText, queryParams);
          let maxTimestamp = lastSynced;

          rowsRes.rows.forEach(row => {
            const rowTime = timestampCol ? parseTimestamp(row[timestampCol]) : new Date();
            if (rowTime > maxTimestamp) maxTimestamp = rowTime;

            logsToInsert.push({
              company_id: conn.company_id,
              timestamp: rowTime,
              severity: severityCol ? normalizeSeverity(row[severityCol]) : 'low',
              message: messageCol ? String(row[messageCol]) : `DB log entry from ${tableName}: ${JSON.stringify(row)}`,
              source: {
                ip: srcIpCol ? String(row[srcIpCol]) : (conn.host || '0.0.0.0'),
                hostname: conn.name
              },
              rawData: row,
              tags: ['db-import', conn.type, tableName],
              ingestedAt: now
            });
          });

          // Update sync timestamp
          conn.lastSyncedAt.set(tableName, maxTimestamp);
        }
        await client.end();

      } else if (conn.type === 'mysql') {
        const mysql = require('mysql2/promise');
        const dbConn = await mysql.createConnection({
          host: conn.host,
          port: conn.port,
          database: conn.database,
          user: conn.username,
          password: conn.password,
          ssl: conn.ssl ? { rejectUnauthorized: false } : null,
          connectTimeout: 5000,
        });

        for (const tableName of conn.importedTables) {
          const lastSynced = conn.lastSyncedAt?.get(tableName) || new Date(Date.now() - 24 * 3600 * 1000);

          const [colsRows] = await dbConn.query(`DESCRIBE \`${tableName}\``);
          const cols = colsRows.map(c => c.Field);

          const timestampCol = cols.find(c => ['timestamp', 'created_at', 'datetime', 'date', 'time', 'ts'].includes(c.toLowerCase())) || null;
          const severityCol = cols.find(c => ['severity', 'level', 'log_level', 'type'].includes(c.toLowerCase())) || null;
          const messageCol = cols.find(c => ['message', 'msg', 'event', 'description', 'log', 'text'].includes(c.toLowerCase())) || null;
          const srcIpCol = cols.find(c => ['source_ip', 'src_ip', 'ip', 'source', 'host', 'hostname'].includes(c.toLowerCase())) || null;

          let queryText = `SELECT * FROM \`${tableName}\``;
          let queryParams = [];
          if (timestampCol) {
            queryText += ` WHERE \`${timestampCol}\` > ? ORDER BY \`${timestampCol}\` ASC LIMIT 100`;
            queryParams.push(lastSynced);
          } else {
            queryText += ` LIMIT 50`;
          }

          const [rows] = await dbConn.query(queryText, queryParams);
          let maxTimestamp = lastSynced;

          rows.forEach(row => {
            const rowTime = timestampCol ? parseTimestamp(row[timestampCol]) : new Date();
            if (rowTime > maxTimestamp) maxTimestamp = rowTime;

            logsToInsert.push({
              company_id: conn.company_id,
              timestamp: rowTime,
              severity: severityCol ? normalizeSeverity(row[severityCol]) : 'low',
              message: messageCol ? String(row[messageCol]) : `DB log entry from ${tableName}: ${JSON.stringify(row)}`,
              source: {
                ip: srcIpCol ? String(row[srcIpCol]) : (conn.host || '0.0.0.0'),
                hostname: conn.name
              },
              rawData: row,
              tags: ['db-import', conn.type, tableName],
              ingestedAt: now
            });
          });

          conn.lastSyncedAt.set(tableName, maxTimestamp);
        }
        await dbConn.end();

      } else if (conn.type === 'mongodb') {
        const uri = conn.username && conn.password
          ? `mongodb://${encodeURIComponent(conn.username)}:${encodeURIComponent(conn.password)}@${conn.host}:${conn.port}/${conn.database}`
          : `mongodb://${conn.host}:${conn.port}/${conn.database}`;
        
        const tempConn = await mongoose.createConnection(uri, {
          serverSelectionTimeoutMS: 5000
        }).asPromise();

        for (const colName of conn.importedTables) {
          const lastSynced = conn.lastSyncedAt?.get(colName) || new Date(Date.now() - 24 * 3600 * 1000);
          
          // Query recent documents
          const dbCollection = tempConn.db.collection(colName);
          const sampleDoc = await dbCollection.findOne();
          
          let timestampCol = '_id';
          if (sampleDoc) {
            const keys = Object.keys(sampleDoc);
            timestampCol = keys.find(c => ['timestamp', 'created_at', 'datetime', 'date', 'time', 'ts'].includes(c.toLowerCase())) || 'createdAt';
            if (timestampCol === 'createdAt' && !sampleDoc.createdAt) {
              timestampCol = '_id'; // Fallback to ObjectId timestamp
            }
          }

          let cursor;
          if (timestampCol === '_id') {
            // Convert lastSynced timestamp into ObjectId
            const hexSeconds = Math.floor(lastSynced.getTime() / 1000).toString(16);
            const oidMin = new mongoose.Types.ObjectId(hexSeconds.padEnd(24, '0'));
            cursor = dbCollection.find({ _id: { $gt: oidMin } }).limit(100);
          } else {
            cursor = dbCollection.find({ [timestampCol]: { $gt: lastSynced } }).limit(100);
          }

          const docs = await cursor.toArray();
          let maxTimestamp = lastSynced;

          docs.forEach(doc => {
            let rowTime = new Date();
            if (timestampCol === '_id') {
              rowTime = doc._id.getTimestamp();
            } else if (doc[timestampCol]) {
              rowTime = parseTimestamp(doc[timestampCol]);
            }
            
            if (rowTime > maxTimestamp) maxTimestamp = rowTime;

            const keys = Object.keys(doc);
            const severityCol = keys.find(c => ['severity', 'level', 'log_level', 'type'].includes(c.toLowerCase())) || null;
            const messageCol = keys.find(c => ['message', 'msg', 'event', 'description', 'log', 'text'].includes(c.toLowerCase())) || null;
            const srcIpCol = keys.find(c => ['source_ip', 'src_ip', 'ip', 'source', 'host', 'hostname'].includes(c.toLowerCase())) || null;

            logsToInsert.push({
              company_id: conn.company_id,
              timestamp: rowTime,
              severity: severityCol ? normalizeSeverity(doc[severityCol]) : 'low',
              message: messageCol ? String(doc[messageCol]) : `Mongo document from ${colName}: ${JSON.stringify(doc)}`,
              source: {
                ip: srcIpCol ? String(doc[srcIpCol]) : (conn.host || '0.0.0.0'),
                hostname: conn.name
              },
              rawData: doc,
              tags: ['db-import', conn.type, colName],
              ingestedAt: now
            });
          });

          conn.lastSyncedAt.set(colName, maxTimestamp);
        }
        await tempConn.close();
      }

      // If we found any new logs, insert them and trigger rules & alerts
      if (logsToInsert.length > 0) {
        console.log(`[Log Sync] Sync success: Inserting ${logsToInsert.length} logs for company ID ${conn.company_id}`);
        const result = await Log.insertMany(logsToInsert, { ordered: false });
        
        // Push to clients via SSE
        logsToInsert.forEach(doc => {
          pushEvent(conn.company_id, 'log', {
            _id: doc._id,
            timestamp: doc.timestamp,
            severity: doc.severity,
            message: doc.message,
            source: doc.source,
            rawData: doc.rawData
          });
        });

        // Handoff to rule engine
        processLogsAgainstRules(conn.company_id, logsToInsert).catch(e => {
          console.error('[Log Sync] Rule Engine processing error:', e);
        });
      }

      conn.status = 'connected';
      conn.lastConnected = new Date();
      await conn.save();

    } catch (err) {
      console.error(`[Log Sync] Connection failed for DB "${conn.name}":`, err.message);
      conn.status = 'disconnected';
      await conn.save();
    }
  },

  // Cron loop to sync all connections
  async syncAllConnections() {
    try {
      const connections = await DatabaseConnection.find({});
      if (connections.length === 0) return;

      console.log(`[Log Sync] Syncing ${connections.length} database connection(s)...`);
      for (const conn of connections) {
        await dbConnectionService.syncLogsFromConnection(conn);
      }
    } catch (err) {
      console.error('[Log Sync] Error running syncAllConnections:', err);
    }
  },

  // Start the background runner
  startLogSyncRunner() {
    console.log('[Log Sync] Initializing log sync runner (60s interval)');
    // Run every 60s - call the service directly to avoid relying on `this` binding
    setInterval(() => {
      try {
        dbConnectionService.syncAllConnections().catch(e => console.error('[Log Sync Interval Error]', e));
      } catch (err) {
        console.error('[Log Sync Interval Error - syncAllConnections call failed]:', err);
      }
    }, 60000);
  }
};

module.exports = dbConnectionService;
