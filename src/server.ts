import 'dotenv/config';
import app from './app.js';
import { connectDB } from './config/db.js';
import logger from './config/logger.js';

const PORT = Number(process.env.PORT || 5000);

void (async () => {
  try {
    await connectDB();
  } catch (err) {
    logger.error('Failed to connect to database:', err);
    process.exit(1);
  }
})();

app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
  logger.info(`API docs available at http://localhost:${PORT}/api-docs`);
});
