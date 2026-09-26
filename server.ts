import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { processConciergeMessage } from './src/services/conciergeEngine.js';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const isProd = process.env.NODE_ENV === 'production';

async function startServer() {
  const app = express();
  app.use(express.json());

  let vite: any = null;

  if (!isProd) {
    vite = await createViteServer({
      server: { 
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== 'true',
      },
      appType: 'custom',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
  }

  // AI Agent API with RAG
  app.post('/api/chat', async (req, res) => {
    try {
      const { message, history } = req.body;
      const clientIp = req.ip || (req.headers['x-forwarded-for'] as string) || 'localhost';
      const result = await processConciergeMessage({ message, history, clientIp });
      res.json(result);
    } catch (error) {
      console.error('Concierge API Error:', error);
      res.status(500).json({ error: 'Falha na comunicação com o concierge.' });
    }
  });

  // Handle SPA routing
  app.get('*', async (req, res, next) => {
    const url = req.originalUrl;
    try {
      if (isProd) {
        res.sendFile(path.join(__dirname, 'dist/index.html'));
      } else {
        const indexPath = path.resolve(__dirname, 'index.html');
        let template = fs.readFileSync(indexPath, 'utf-8');
        template = await vite.transformIndexHtml(url, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(template);
      }
    } catch (e) {
      if (vite) {
        vite.ssrFixStacktrace(e);
      }
      next(e);
    }
  });

  const port = process.env.PORT || 3000;
  app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
  });
}

startServer();

