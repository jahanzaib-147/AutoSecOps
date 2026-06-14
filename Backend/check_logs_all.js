require('dotenv').config();
const { MongoClient } = require('mongodb');

(async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/autosecops';
  const client = new MongoClient(uri);
  await client.connect();

  const db = client.db();
  const col = db.collection('logs');

  const total = await col.countDocuments({});
  console.log(`\nTotal logs in DB: ${total}\n`);

  // Group by protocol
  const byProto = await col.aggregate([
    { $group: { _id: '$protocol', count: { $sum: 1 } } },
    { $sort: { count: -1 } }
  ]).toArray();

  console.log('=== Logs by Protocol ===');
  byProto.forEach(r => console.log(`  ${r._id || 'null'}: ${r.count}`));

  // Group by event type
  const byEvt = await col.aggregate([
    { $group: { _id: '$event.type', count: { $sum: 1 } } },
    { $sort: { count: -1 } }
  ]).toArray();

  console.log('\n=== Logs by Event Type ===');
  byEvt.forEach(r => console.log(`  ${r._id || 'null'}: ${r.count}`));

  // Check if event.id exists
  const withId = await col.countDocuments({ 'event.id': { $exists: true, $ne: null } });
  const withoutId = await col.countDocuments({ $or: [{ 'event.id': { $exists: false } }, { 'event.id': null }] });
  console.log(`\n=== Event ID presence ===`);
  console.log(`  With event.id: ${withId}`);
  console.log(`  Without event.id: ${withoutId}`);

  // Sample 5 latest logs
  const latest = await col.find({}).sort({ timestamp: -1 }).limit(5).toArray();
  console.log('\n=== 5 Latest Logs (summary) ===');
  latest.forEach(l => {
    console.log(`  [${new Date(l.timestamp).toLocaleString()}] proto=${l.protocol} evtType=${l.event?.type} evtId=${l.event?.id ?? 'NONE'} | ${l.message?.slice(0, 60)}`);
  });

  await client.close();
})();
