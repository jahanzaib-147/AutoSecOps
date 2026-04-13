const mongoose = require('mongoose');

let isConnected = false;

async function connectMongo(uri) {
  if (isConnected) return;

  mongoose.set('strictQuery', true);

  await mongoose.connect(uri, {
    autoIndex: true,
  });

  isConnected = true;
}

module.exports = { connectMongo };

