const mongoose = require('./Backend/node_modules/mongoose');
const { AskAiMl } = require('./Backend/models/AskAiMl');

async function checkAiLogs() {
  console.log('Connecting to MongoDB...');
  await mongoose.connect('mongodb://127.0.0.1:27017/autosecops');
  console.log('Connected!');
  
  const logs = await AskAiMl.find({}).sort({ createdAt: -1 }).limit(3).lean();
  console.log('\n=============================================');
  console.log('   RECENT AUTOSECOPS ASK AI DATABASE LOGS');
  console.log('=============================================');
  
  if (logs.length === 0) {
    console.log('No AI records found in the database.');
  }
  
  logs.forEach((log, index) => {
    console.log(`\n[LOG #${index + 1}] Timestamp: ${log.createdAt}`);
    console.log(`- User: ${log.userId}`);
    console.log(`- Prompt Input: "${log.input?.message || JSON.stringify(log.input)}"`);
    console.log(`- Execution Status: ${log.status}`);
    console.log(`- AI Verdict Output:`, JSON.stringify(log.output?.verdict || 'No verdict', null, 2));
    console.log(`- AI Response Summary:\n  ${log.output?.summary || 'No summary'}`);
    console.log('---------------------------------------------');
  });
  
  await mongoose.disconnect();
}

checkAiLogs().catch(console.error);
