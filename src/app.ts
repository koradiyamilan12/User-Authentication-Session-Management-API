import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

import express from 'express';
import YAML from 'js-yaml';
import swaggerUi from 'swagger-ui-express';

import errorHandler from './middlewares/errorHandler.js';
import requestLogger from './middlewares/requestLogger.js';
import routes from './routes/index.js';

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const yamlFilePath = path.join(__dirname, 'docs', 'index.yaml');
const swaggerDocument: any = YAML.load(fs.readFileSync(yamlFilePath, 'utf8'));
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Middlewares
app.use(requestLogger); // HTTP request logging
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api/v1', routes);
app.use(errorHandler);

export default app;
