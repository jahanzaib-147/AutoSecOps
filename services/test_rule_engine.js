const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });
const mongoose = require('mongoose');
const { connectMongo } = require('./db/mongo');
const { Rule } = require('./models/Rule');
const { Alert } = require('./models/Alert');
const { Company } = require('./models/Company');
const { processLogsAgainstRules } = require('./services/ruleEngineService');

async function testRuleEngine() {
  await connectMongo(process.env.MONGODB_URI);
  console.log('Connected to DB');

  const company = await Company.findOne({ name: 'Acme Security Corp' });
  if (!company) {
    console.error('Test company not found. Run seed.js first.');
    process.exit(1);
  }

  // 1. Create a Test Rule
  console.log('Creating Test Rule...');
  await Rule.deleteMany({ name: 'TEST: SSH Brute Force' });
  const rule = await Rule.create({
    company_id: company._id,
    name: 'TEST: SSH Brute Force',
    description: 'Detects SSH failure pattern',
    severity: 'critical',
    isEnabled: true,
    threshold: 3,
    timeWindow: 60,
    conditions: [
      { field: 'message', operator: 'contains', value: 'Failed password for root' }
    ]
  });

  // 2. Simulate Ingesting 3 Logs (to trip the threshold of 3)
  console.log('Ingesting logs...');
  const logsData = [
    { company_id: company._id, timestamp: new Date(), message: 'Failed password for root from 1.1.1.1', source: { ip: '1.1.1.1' }, severity: 'high' },
    { company_id: company._id, timestamp: new Date(), message: 'Failed password for root from 1.1.1.1', source: { ip: '1.1.1.1' }, severity: 'high' },
    { company_id: company._id, timestamp: new Date(), message: 'Failed password for root from 1.1.1.1', source: { ip: '1.1.1.1' }, severity: 'high' }
  ];

  const insertedLogs = await mongoose.model('Log').insertMany(logsData);
  console.log(`Inserted ${insertedLogs.length} logs.`);

  // We simulate the log ingestion flow
  await processLogsAgainstRules(company._id, insertedLogs);

  // 3. Check for Alert
  console.log('Checking for alerts...');
  const alert = await Alert.findOne({ ruleId: rule._id });
  if (alert) {
    console.log('✅ SUCCESS: Alert spawned by Rule Engine!');
    console.log('Alert Title:', alert.title);
  } else {
    console.error('❌ FAILURE: No alert was spawned.');
  }

  process.exit(0);
}

testRuleEngine().catch(err => {
  console.error(err);
  process.exit(1);
});
