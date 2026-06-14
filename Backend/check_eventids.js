require('dotenv').config();
const { MongoClient } = require('mongodb');

(async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/siem_dashboard';
  const client = new MongoClient(uri);
  await client.connect();
  const db = client.db();
  const col = db.collection('logs');

  // Check latest logs with event IDs by protocol
  const byProtoWithId = await col.aggregate([
    { $match: { 'event.id': { $exists: true, $ne: null } } },
    { $group: { _id: '$protocol', count: { $sum: 1 }, sampleId: { $first: '$event.id' } } },
    { $sort: { count: -1 } }
  ]).toArray();

  console.log('=== Logs WITH event.id by Protocol ===');
  byProtoWithId.forEach(r => console.log(`  ${r._id || 'null'}: ${r.count}  (sample id: ${r.sampleId})`));

  // Check a sample EVENTLOG with event.id
  const sampleEventlog = await col.findOne({ protocol: 'EVENTLOG', 'event.id': { $exists: true } });
  console.log('\n=== Sample EVENTLOG with id ===');
  if (sampleEventlog) {
    console.log(`  evtId=${sampleEventlog.event.id} evtType=${sampleEventlog.event.type} msg=${sampleEventlog.message?.slice(0,60)}`);
  } else {
    console.log('  No EVENTLOG with event.id found');
  }

  // Check if any PROCESS logs have id
  const sampleProc = await col.findOne({ protocol: 'PROCESS', 'event.id': { $exists: true } });
  console.log('\n=== Sample PROCESS with id ===');
  if (sampleProc) {
    console.log(`  evtId=${sampleProc.event.id} evtType=${sampleProc.event.type} msg=${sampleProc.message?.slice(0,60)}`);
  } else {
    console.log('  No PROCESS with event.id found');
  }

  await client.close();
})();
