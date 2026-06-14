require('dotenv').config({path:'.env'});
const {connectMongo}=require('./db/mongo');
const {Log}=require('./models/Log');
connectMongo(process.env.MONGODB_URI).then(async()=>{
  const usb=await Log.find({
    $or:[
      {'event.type':'USBEvent'},
      {'event.category':'RemovableMedia'},
      {tags:'usb'},
      {message:{$regex:'USB',$options:'i'}},
      {'event.category':'BTHUSB'}
    ]
  }).sort({timestamp:-1}).limit(10).lean();
  console.log('USB related logs:',usb.length);
  usb.forEach(l=>console.log(' -',new Date(l.timestamp).toLocaleString(),'|',l.event?.type,'|',l.message?.slice(0,70)));
  process.exit(0);
}).catch(e=>{console.error(e.message);process.exit(1)});
