import 'dotenv/config';
import http from 'node:http';
import mongoose from 'mongoose';
import { Server } from 'socket.io';
import app from './app.js';
import { initializeQueue } from './services/queueService.js';
import { processOrchestrationJob } from './services/orchestrationService.js';
import { createWorker } from './services/queueService.js';

const port = Number(process.env.PORT || 5000);
const server = http.createServer(app);

export const io = new Server(server, {
  cors: { origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173', credentials: true },
});
app.locals.io = io;
app.use('/pdfs', (await import('express')).default.static('storage/pdfs'));

io.on('connection', (socket) => {
  socket.emit('connection_ready', { service: 'nxtbiz' });
});

async function start() {
  if (process.env.MONGODB_URI) {
    await mongoose.connect(process.env.MONGODB_URI);
    console.info('NxtBiz database connected');
  } else {
    console.warn('NxtBiz is starting without MongoDB; database-backed routes are unavailable.');
  }

  const queueResources = initializeQueue();
  if (queueResources) createWorker(queueResources.connection, (payload) => processOrchestrationJob(payload, io));

  server.listen(port, () => console.info(`NxtBiz server listening on port ${port}`));
}

start().catch((error) => {
  console.error('NxtBiz server failed to start:', error.message);
  process.exit(1);
});
