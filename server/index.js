import express from 'express';
import cors from 'cors';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs';
import { config } from 'dotenv';

import logger from './utils/logger.js';

import hotspotsRouter from './routes/hotspots.js';
import searchRouter from './routes/search.js';
import categoriesRouter from './routes/categories.js';
import settingsRouter from './routes/settings.js';
import notificationsRouter from './routes/notifications.js';
import blogsRouter from './routes/blogs.js';
import githubRouter from './routes/github.js';
import techNewsRouter from './routes/techNews.js';

import { initScheduler } from './services/scheduler.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import { swaggerDocument } from './docs/swagger.js';

config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

const dataDir = join(__dirname, '../data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const corsOrigin = process.env.CORS_ORIGIN || '*';
app.use(cors({ origin: corsOrigin }));
app.use(express.json());

app.use('/api/hotspots', hotspotsRouter);
app.use('/api/search', searchRouter);
app.use('/api/categories', categoriesRouter);
app.use('/api/settings', settingsRouter);
app.use('/api/notifications', notificationsRouter);
app.use('/api/blogs', blogsRouter);
app.use('/api/github', githubRouter);
app.use('/api/technews', techNewsRouter);

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    storage: process.env.USE_SUPABASE === 'true' ? 'supabase' : 'memory'
  });
});

app.get('/api/docs', (req, res) => {
  res.json(swaggerDocument);
});

app.get('/api/docs/spec', (req, res) => {
  res.json(swaggerDocument);
});

const swaggerHtml = `
<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>热点追踪 API 文档</title>
  <link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist@5.9.0/swagger-ui.css">
  <style>
    body { margin: 0; }
    .swagger-ui .topbar { display: none; }
  </style>
</head>
<body>
  <div id="swagger-ui"></div>
  <script src="https://unpkg.com/swagger-ui-dist@5.9.0/swagger-ui-bundle.js"></script>
  <script>
    window.onload = function() {
      SwaggerUIBundle({
        url: '/api/docs/spec',
        dom_id: '#swagger-ui',
        deepLinking: true,
        presets: [SwaggerUIBundle.presets.apis, SwaggerUIBundle.SwaggerUIStandalonePreset],
        layout: 'BaseLayout',
        docExpansion: 'list'
      });
    };
  </script>
</body>
</html>
`;

app.get('/api/docs/ui', (req, res) => {
  res.send(swaggerHtml);
});

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => {
  logger.info(`Server started at http://localhost:${PORT}`);
  logger.info(`API docs: http://localhost:${PORT}/api/docs/ui`);
  initScheduler()
    .then(() => {
      logger.info('Scheduler started');
    })
    .catch((error) => {
      logger.error('Scheduler startup failed, API still available', error);
    });
});
