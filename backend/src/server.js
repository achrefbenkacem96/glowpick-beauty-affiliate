import app from './app.js';
import { connectDB } from './config/db.js';
import { env } from './config/env.js';

try {
  await connectDB();
  app.listen(env.port, () => {
    console.log(`GlowPick API running on http://localhost:${env.port} (${env.nodeEnv})`);
  });
} catch (err) {
  console.error('Failed to start:', err.message);
  console.error('Is MongoDB running? Try: docker compose up -d  (from the project root)');
  process.exit(1);
}
