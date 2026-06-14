const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { connectMongo } = require('../db/mongo');
const { User } = require('../models/User');
const bcrypt = require('bcryptjs');

async function main() {
  const [,, email, newPassword] = process.argv;
  if (!email || !newPassword) {
    console.error('Usage: node reset_admin_password.js <email> <newPassword>');
    process.exit(1);
  }

  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    console.error('MONGODB_URI missing in Backend/.env');
    process.exit(1);
  }

  await connectMongo(mongoUri);
  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) {
    console.error('User not found:', email);
    process.exit(1);
  }

  const hash = await bcrypt.hash(newPassword, 10);
  user.passwordHash = hash;
  await user.save();
  console.log('Password updated for', email);
  process.exit(0);
}

main().catch(err => { console.error('Error:', err); process.exit(1); });
