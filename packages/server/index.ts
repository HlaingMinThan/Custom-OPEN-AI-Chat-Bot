import express from 'express';
import dotevn from 'dotenv';
import ChatController from './controllers/ChatController';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

dotevn.config();

const app = express();
const PORT = 5173;
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const isDevelopment = process.env.NODE_ENV !== 'production';

app.use(express.json());

// API routes
app.get('/api/hello', (req, res) => {
   res.json({ Hello: 'World' });
});
app.post('/api/chat', ChatController.sendMessage);

// Serve frontend
async function setupServer() {
   if (isDevelopment) {
      // In development, use Vite middleware
      const { createServer } = await import('vite');
      const vite = await createServer({
         server: { middlewareMode: true },
         root: join(__dirname, '../client'),
         appType: 'spa',
      });
      app.use(vite.middlewares);
   } else {
      // In production, serve static files
      const clientDistPath = join(__dirname, '../client/dist');
      app.use(express.static(clientDistPath));
      app.get('*', (req, res) => {
         res.sendFile(join(clientDistPath, 'index.html'));
      });
   }

   app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
      if (isDevelopment) {
         console.log('Frontend and backend are both running on port 5173');
      }
   });
}

setupServer().catch((error) => {
   console.error('Error setting up server:', error);
   process.exit(1);
});
