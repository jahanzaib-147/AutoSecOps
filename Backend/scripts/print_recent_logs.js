const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const { Log } = require('../models/Log');

async function main(){
  await mongoose.connect(process.env.MONGODB_URI, { autoIndex: false });
  const docs = await Log.find({}).sort({ timestamp: -1 }).limit(20).lean();
  docs.forEach(d => {
    console.log('---');
    console.log('ts:', d.timestamp);
    console.log('msg:', d.message);
    console.log('event.id:', d.event && d.event.id);
    console.log('event.type:', d.event && d.event.type);
    console.log('raw:', (d.rawData && d.rawData.protocol) || d.protocol);
  });
  await mongoose.disconnect();
}

main().catch(err => { console.error(err); process.exit(1); });
