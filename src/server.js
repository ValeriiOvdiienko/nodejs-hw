// imports
import express from 'express';
import cors from 'cors';
import pino from 'pino-http';
import 'dotenv/config';
// initialization
const app = express();
const PORT = process.env.PORT ?? 3000;
// global middlewares
app.use(express.json());
app.use(cors());
app.use(
  pino({
    level: 'info',
    transport: {
      target: 'pino-pretty',
      options: {
        colorize: true,
        translateTime: 'HH:MM:ss',
        ignore: 'pid,hostname',
        messageFormat:
          '{req.method} {req.url} {res.statusCode} - {responseTime}ms',
        hideObject: true,
      },
    },
  }),
);
// routes
// all notes
app.get('/notes', (req, res) => {
  res.status(200).json({
    message: 'Retrieved all notes',
  });
});
// note by id
app.get('/notes/:noteId', (req, res) => {
  const { noteId } = req.params;
  res.status(200).json({
    message: `Retrieved note with ID: ${noteId}`,
  });
});
// error route
app.get('/test-error', () => {
  throw new Error('Simulated server error');
});
// 404 middleware
app.use((req, res) => {
  res.status(404).json({
    message: 'Route not found',
  });
});
// err middleware
app.use((err, req, res, next) => {
  res.status(500).json({
    message: err.message,
  });
});
// server start
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
