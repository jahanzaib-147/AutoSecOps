const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

const { createApp } = require('./app');
const { connectMongo } = require('./db/mongo');

const PORT = process.env.PORT ? Number(process.env.PORT) : 3001;

async function main() {
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    throw new Error('Missing required env var: MONGODB_URI');
  }

  await connectMongo(mongoUri);

  const dbConnectionService = require('./services/dbConnectionService');
  dbConnectionService.startLogSyncRunner();

  const app = createApp();
  app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`Services listening on http://localhost:${PORT}`);
  });
}

main().catch((err) => {
  // eslint-disable-next-line no-console
  console.error('Fatal startup error:', err);
  process.exit(1);
});

