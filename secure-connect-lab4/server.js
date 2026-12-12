require('dotenv').config();
const express = require('express');
const http = require('http');
const mongoose = require('mongoose');
const { Server } = require('socket.io');

const authRoutes = require('./routes/authRoutes');
const noteRoutes = require('./routes/noteRoutes');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: '*' },
});

// Middleware
app.use(express.json());

// REST API Routes
app.use('/api/auth', authRoutes);
app.use('/api/notes', noteRoutes);

// Real-Time Chat via Socket.IO
io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`);

  // Join room event
  socket.on('joinRoom', (room = 'general') => {
    socket.join(room);
    console.log(`${socket.id} joined room ${room}`);
  });

  // Chat message event
  socket.on('chatMessage', ({ room = 'general', sender, message }) => {
    console.log(`[${room}] ${sender}: ${message}`);
    io.to(room).emit('message', { room, sender, message });
  });

  socket.on('disconnect', () => {
    console.log(`User disconnected: ${socket.id}`);
  });
});

// Connect DB & Start Server
const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    server.listen(PORT, () => {
      console.log(`[server] listening on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error:', err.message);
  });
