const crypto = require('crypto');

function getEncKey() {
  const raw = process.env.INGESTION_KEY_ENC_SECRET;
  if (!raw) throw new Error('Missing required env var: INGESTION_KEY_ENC_SECRET');

  const key = Buffer.from(raw, 'base64');
  if (key.length !== 32) {
    throw new Error('INGESTION_KEY_ENC_SECRET must be base64-encoded 32 bytes');
  }
  return key;
}

function encryptString(plaintext) {
  const iv = crypto.randomBytes(12);
  const key = getEncKey();
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const enc = Buffer.concat([cipher.update(String(plaintext), 'utf8'), cipher.final()]);
  const tag = cipher.getAuthTag();
  return {
    ciphertextB64: enc.toString('base64'),
    ivB64: iv.toString('base64'),
    tagB64: tag.toString('base64'),
  };
}

function decryptString({ ciphertextB64, ivB64, tagB64 }) {
  const key = getEncKey();
  const iv = Buffer.from(ivB64, 'base64');
  const tag = Buffer.from(tagB64, 'base64');
  const ciphertext = Buffer.from(ciphertextB64, 'base64');
  const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
  decipher.setAuthTag(tag);
  const dec = Buffer.concat([decipher.update(ciphertext), decipher.final()]);
  return dec.toString('utf8');
}

module.exports = { encryptString, decryptString };

