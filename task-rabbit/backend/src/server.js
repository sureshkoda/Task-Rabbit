import express from 'express';
import http from 'http';
import { Server as IOServer } from 'socket.io';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import authRoutes from './routes/auth.js';
import tasksRoutes from './routes/tasks.js';
import chatRoutes from './routes/chat.js';
import paymentsRoutes from './routes/payments.js';

dotenv.config();
const app = express();
const server = http.createServer(app);
const io = new IOServer(server, { cors: { origin: true, credentials: true } });

app.use(cors({ origin: process.env.FRONTEND_ORIGIN || 'http://localhost:3000', credentials: true }));
app.use(cookieParser());
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/tasks', tasksRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/payments', paymentsRoutes);

// Socket.io - join per task room
io.on('connection', (socket) => {
  socket.on('join-task', (taskId) => socket.join(taskId));
  socket.on('task-message', (payload) => {
    const { taskId, message, from } = payload;
    io.to(taskId).emit('task-message', { taskId, message, from, createdAt: new Date() });
  });
});

const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/taskrabbit')
  .then(() => {
    console.log('MongoDB connected');
    server.listen(PORT, () => console.log(`Server listening on ${PORT}`));
  })
  .catch(err => console.error(err));


import { serveFrontend } from './server_static.js';

// serve frontend if built
const distPath = process.env.FRONTEND_DIST || 'frontend/dist';
if (require('fs').existsSync(distPath)) {
  serveFrontend(app);
}
