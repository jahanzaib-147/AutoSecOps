const bcrypt = require('bcryptjs');
const { nanoid } = require('nanoid');
const { Company } = require('../models/Company');
const { encryptString, decryptString } = require('./cryptoService');

function generateIngestionApiKey() {
  return `ing_${nanoid(32)}`;
}

async function createCompany({ name }) {
  const plaintextKey = generateIngestionApiKey();
  const hash = await bcrypt.hash(plaintextKey, 12);
  const enc = encryptString(plaintextKey);

  const company = await Company.create({
    name,
    ingestionApiKeyHash: hash,
    ingestionApiKeyEnc: enc.ciphertextB64,
    ingestionApiKeyEncMeta: { iv: enc.ivB64, tag: enc.tagB64 },
    ingestionKeyUpdatedAt: new Date(),
  });

  return { company, plaintextIngestionKey: plaintextKey };
}

async function getCompanyIngestionKeyPlaintext(companyId) {
  const company = await Company.findById(companyId).lean();
  if (!company) return null;
  const plaintext = decryptString({
    ciphertextB64: company.ingestionApiKeyEnc,
    ivB64: company.ingestionApiKeyEncMeta.iv,
    tagB64: company.ingestionApiKeyEncMeta.tag,
  });
  return { company, plaintext };
}

async function findCompanyByApiKey(apiKey) {
  const companies = await Company.find({}).lean();
  for (const c of companies) {
    const ok = await bcrypt.compare(apiKey, c.ingestionApiKeyHash);
    if (ok) return c;
  }
  return null;
}

module.exports = { createCompany, getCompanyIngestionKeyPlaintext, findCompanyByApiKey };

