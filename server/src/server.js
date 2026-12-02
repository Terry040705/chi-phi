import 'dotenv/config';
import { createApp } from './app.js';
import { getDb, closeDb } from './database/connection.js';
import { seedDatabase } from './database/seed.js';

const PORT = Number(process.env.PORT) || 5000;

// Initialize SQLite database, run migrations, and seed sample data on first run
const db = getDb();
seedDatabase(db);

const app = createApp();
const server = app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});

function shutdown() {
  server.close(() => {
    closeDb();
    process.exit(0);
  });
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
