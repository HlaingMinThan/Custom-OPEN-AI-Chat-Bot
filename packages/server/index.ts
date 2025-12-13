import express from 'express';
import dotevn from 'dotenv';
import ChatController from './controllers/ChatController';

dotevn.config();

const app = express();
const PORT = 3000;
app.use(express.json());

app.get('/', (req, res) => {
   res.send(process.env.OPEN_AI_API_KEY);
});
app.get('/api/hello', (req, res) => {
   res.json({ Hello: 'World' });
});
app.post('/api/chat', ChatController.sendMessage);

app.listen(PORT, () => {
   console.log(`Server is running on http://localhost:${PORT}`);
});
