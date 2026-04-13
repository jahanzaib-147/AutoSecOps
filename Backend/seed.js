const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const mongoose = require('mongoose');

const { connectMongo } = require('./db/mongo');
const { registerCompanyAndUser } = require('./services/authService');
const { Log } = require('./models/Log');
const { Alert } = require('./models/Alert');
const { SupportTicket } = require('./models/SupportTicket');

async function seed() {
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    console.error('Missing required env var: MONGODB_URI');
    process.exit(1);
  }

  console.log('Connecting to MongoDB...');
  await connectMongo(mongoUri);
  console.log('Connected.');

  console.log('Clearing old data (Logs, Alerts, Tickets, Users, Companies)...');
  await mongoose.connection.db.dropDatabase();

  console.log('Creating Test Company and Admin User...');
  const { createdCompany, createdUser } = await registerCompanyAndUser({
    company: { name: 'Acme Security Corp' },
    user: { name: 'Admin', email: 'admin@acme.com', password: 'password123' },
  });
  console.log(`Company ID: ${createdCompany._id}`);
  console.log(`Admin Email: admin@acme.com | Password: password123`);

  console.log('Seeding Logs...');
  const logs = [];
  const severities = ['low', 'medium', 'high', 'critical'];
  for (let i = 0; i < 50; i++) {
    logs.push({
      company_id: createdCompany._id,
      timestamp: new Date(Date.now() - Math.floor(Math.random() * 7 * 24 * 60 * 60 * 1000)), // up to 7 days ago
      severity: severities[Math.floor(Math.random() * severities.length)],
      source: { ip: `192.168.1.${Math.floor(Math.random() * 255)}` },
      destination: { ip: `10.0.0.${Math.floor(Math.random() * 255)}` },
      message: `Sample log message ${i} - Anomalous behavior detected`,
      protocol: 'TCP',
      event: { category: 'network' }
    });
  }
  await Log.insertMany(logs);

  console.log('Seeding Alerts...');
  const alerts = [];
  for (let i = 0; i < 15; i++) {
    alerts.push({
      company_id: createdCompany._id,
      title: `Suspicious Login Attempt #${i}`,
      severity: severities[Math.floor(Math.random() * severities.length)],
      timestamp: new Date(Date.now() - Math.floor(Math.random() * 3 * 24 * 60 * 60 * 1000)),
      status: Math.random() > 0.5 ? 'active' : 'resolved'
    });
  }
  await Alert.insertMany(alerts);

  console.log('Seeding Support Tickets...');
  const tickets = [];
  for (let i = 0; i < 5; i++) {
    tickets.push({
      company_id: createdCompany._id,
      subject: `Help with configuration #${i}`,
      category: 'General',
      description: 'I need assistance setting up the SIEM.',
      status: 'open',
      createdBy: createdUser._id
    });
  }
  await SupportTicket.insertMany(tickets);

  console.log('Database seeded successfully!');
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seeding error:', err);
  process.exit(1);
});
