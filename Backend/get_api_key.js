const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const { connectMongo } = require('./db/mongo');
const { Company } = require('./models/Company');
const { decryptString } = require('./services/cryptoService');

async function main() {
  await connectMongo(process.env.MONGODB_URI);
  const companies = await Company.find({}).lean();

  if (companies.length === 0) {
    console.log('\n❌ No company found. Please register first at http://localhost:3000/register\n');
    process.exit(0);
  }

  console.log('\n========================================');
  console.log('   AutoSecOops SIEM - API Keys');
  console.log('========================================');

  for (const c of companies) {
    try {
      const key = decryptString({
        ciphertextB64: c.ingestionApiKeyEnc,
        ivB64:         c.ingestionApiKeyEncMeta.iv,
        tagB64:        c.ingestionApiKeyEncMeta.tag,
      });
      console.log(`\nCompany : ${c.name}`);
      console.log(`ID      : ${c._id}`);
      console.log(`API Key : ${key}`);
    } catch (e) {
      console.log(`\nCompany : ${c.name} — Could not decrypt key: ${e.message}`);
    }
  }

  console.log('\n========================================');
  console.log('Copy the API Key above into:');
  console.log('  autosecoops-ingestion.bat  →  set API_KEY=<key>');
  console.log('========================================\n');
  process.exit(0);
}

main().catch(e => { console.error(e); process.exit(1); });
