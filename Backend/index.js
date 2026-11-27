// const express = require('express');
// const cors = require('cors');
// const dotenv = require('dotenv');
// const cookieParser = require('cookie-parser');
// const http = require('http');
// const { Server } = require('socket.io');
// const connectDB = require('./config/db');

// // Models
// const User = require('./models/User');
// const Chat = require('./models/Chat'); // ✅ Add Chat model

// // Routes
// const authRoutes = require('./routes/auth');
// const languageRoutes = require('./routes/languages');
// const translateRoutes = require('./routes/translate');
// const statsRoutes = require('./routes/stats');

// //new thing i addded
// const translateText = require('./utils/translatetext');

// dotenv.config();

// // Init app
// const app = express();
// const server = http.createServer(app);

// // Connect to MongoDB
// connectDB();

// // Middleware
// app.use(cors({
//   origin: process.env.CLIENT_ORIGIN || 'http://localhost:3000',
//   credentials: true
// }));
// app.use(cookieParser());
// app.use(express.json());

// // Routes
// app.use('/auth', authRoutes);
// app.use('/languages', languageRoutes);
// app.use('/translate', translateRoutes);
// app.use('/stats', statsRoutes);

// // Health check
// app.get('/', (req, res) => res.send("✅ API is running..."));

// // ===================== SOCKET.IO =====================
// const io = new Server(server, {
//   cors: {
//     origin: process.env.CLIENT_ORIGIN || 'http://localhost:3000',
//     credentials: true
//   }
// });

// // Maps for tracking users
// const usersOnline = new Map(); // userId => { socketId, username, language }
// const socketIdToUserId = new Map(); // socketId => userId

// // Broadcast updated user list to all clients
// const broadcastUserList = () => {
//   const userList = Array.from(usersOnline.values()).map(user => ({
//     username: user.username,
//     userId: user.userId,
//     language: user.language
//   }));
//   io.emit('userListUpdate', userList);
// };

// // Socket logic
// io.on('connection', (socket) => {
//   console.log(`🟢 Socket connected: ${socket.id}`);

//   socket.on('userConnected', ({ username, userId, language }) => {
//     if (!username || !userId) {
//       console.warn(`❌ Invalid user connection: missing username or userId from ${socket.id}`);
//       socket.disconnect(true);
//       return;
//     }

//     const existing = usersOnline.get(userId);
//     if (existing && existing.socketId !== socket.id) {
//       const oldSocket = io.sockets.sockets.get(existing.socketId);
//       if (oldSocket) oldSocket.disconnect(true);
//     }

//     usersOnline.set(userId, { socketId: socket.id, username, userId, language });
//     socketIdToUserId.set(socket.id, userId);

//     console.log(`✅ User connected: ${username} (${userId}) via socket ${socket.id}`);
//     broadcastUserList();
//   });
// socket.on("privateMessage", async (data) => {
//   const senderUserId = socketIdToUserId.get(socket.id);
//   const sender = usersOnline.get(senderUserId);

//   if (!senderUserId || !data.recipientId || !data.text) {
//     console.warn(`⚠️ Invalid message from socket ${socket.id}:`, data);
//     return;
//   }

//   const recipient = usersOnline.get(data.recipientId);
//   const timestamp = new Date().toISOString();

//   // 1. Translate if recipient is online and language differs
//   let translatedText = data.text;
//   if (recipient && sender.language !== recipient.language) {
//     try {
//       translatedText = await translateText(data.text, sender.language, recipient.language);
//     } catch (err) {
//       console.error("❌ Translation failed, sending original text.");
//       translatedText = data.text;
//     }
//   }

//   // 2. Save to DB
//   try {
//     await Chat.create({
//       senderId: senderUserId,
//       roomId: null,
//       text: data.text, // original
//       translatedText: translatedText,
//       languageFrom: sender.language || "en",
//       languageTo: recipient?.language || "en",
//       createdAt: timestamp
//     });
//   } catch (err) {
//     console.error("❌ Error saving message:", err);
//   }

//   // 3. Emit to recipient with translated text
//   if (recipient) {
//     io.to(recipient.socketId).emit("privateMessage", {
//       text: translatedText,
//       originalText: data.text,
//       senderId: senderUserId,
//       sender: sender.username,
//       recipientId: data.recipientId,
//       timestamp,
//       translated: sender.language !== recipient.language
//     });
//   } else {
//     socket.emit("messageError", {
//       type: "recipient_offline",
//       message: `User ${data.recipientId} is currently offline.`,
//       recipientId: data.recipientId
//     });
//   }

//   // 4. Emit to sender with original text
//   socket.emit("privateMessage", {
//     text: data.text,
//     senderId: senderUserId,
//     sender: sender.username,
//     recipientId: data.recipientId,
//     timestamp,
//     translated: false
//   });
// });
// //*************************************************************************************************** */
//   // socket.on("privateMessage", async (data) => {
//   //   const senderUserId = socketIdToUserId.get(socket.id);
//   //   const sender = usersOnline.get(senderUserId);

//   //   if (!senderUserId || !data.recipientId || !data.text) {
//   //     console.warn(`⚠️ Invalid message from socket ${socket.id}:`, data);
//   //     return;
//   //   }

//   //   const recipient = usersOnline.get(data.recipientId);
//   //   const timestamp = new Date().toISOString();

//   //   // ✅ Save message to MongoDB
//   //   try {
//   //     await Chat.create({
//   //       senderId: senderUserId,
//   //       roomId: null, // Optional
//   //       text: data.text,
//   //       languageFrom: sender?.language || "en",
//   //       languageTo: recipient?.language || "en",
//   //       createdAt: timestamp
//   //     });
//   //     console.log(`💾 Message stored: ${sender.username} → ${data.recipientId}`);
//   //   } catch (err) {
//   //     console.error("❌ Error saving message:", err);
//   //   }

//   //   // Emit message to recipient
//   //   if (recipient) {
//   //     io.to(recipient.socketId).emit("privateMessage", {
//   //       text: data.text,
//   //       senderId: senderUserId,
//   //       sender: sender.username,
//   //       recipientId: data.recipientId,
//   //       timestamp
//   //     });
//   //   } else {
//   //     socket.emit("messageError", {
//   //       type: "recipient_offline",
//   //       message: `User ${data.recipientId} is currently offline.`,
//   //       recipientId: data.recipientId
//   //     });
//   //   }

//   //   // Also emit to sender (for self chat display)
//   //   if (!recipient || socket.id !== recipient.socketId) {
//   //     socket.emit("privateMessage", {
//   //       text: data.text,
//   //       senderId: senderUserId,
//   //       sender: sender.username,
//   //       recipientId: data.recipientId,
//   //       timestamp
//   //     });
//   //   }
//   // });//*************************************************************************************************** */

//   socket.on('disconnect', (reason) => {
//     const userId = socketIdToUserId.get(socket.id);
//     if (userId) {
//       const disconnectedUser = usersOnline.get(userId)?.username || userId;
//       usersOnline.delete(userId);
//       socketIdToUserId.delete(socket.id);
//       console.log(`🔴 User disconnected: ${disconnectedUser} (Socket: ${socket.id}, Reason: ${reason})`);
//       broadcastUserList();
//     } else {
//       console.log(`🔴 Unknown socket disconnected: ${socket.id}`);
//     }
//   });
// });

// // ===================== START SERVER =====================
// const PORT = process.env.PORT || 5002;
// server.listen(PORT, () => {
//   console.log(`🚀 Server running on http://localhost:${PORT}`);
// });


const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const cookieParser = require('cookie-parser');
const http = require('http');
const { Server } = require('socket.io');
const connectDB = require('./config/db');

// Models
const User = require('./models/User');
const Chat = require('./models/Chat');

// Routes
const authRoutes = require('./routes/auth');
const languageRoutes = require('./routes/languages');
const translateRoutes = require('./routes/translate');
const statsRoutes = require('./routes/stats');

// Translation utility
const translateText = require('./utils/translatetext');

dotenv.config();

// Init app
const app = express();
const server = http.createServer(app);

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors({
  origin: process.env.CLIENT_ORIGIN || 'http://localhost:3000',
  credentials: true
}));
app.use(cookieParser());
app.use(express.json());

// Routes
app.use('/auth', authRoutes);
app.use('/languages', languageRoutes);
app.use('/translate', translateRoutes);
app.use('/stats', statsRoutes);

// Health check
app.get('/', (req, res) => res.send("✅ API is running..."));

// ===================== SOCKET.IO =====================
const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_ORIGIN || 'http://localhost:3000',
    credentials: true
  }
});

// Maps for tracking users
const usersOnline = new Map(); // userId => { socketId, username, language }
const socketIdToUserId = new Map(); // socketId => userId

// Broadcast updated user list to all clients
const broadcastUserList = () => {
  const userList = Array.from(usersOnline.values()).map(user => ({
    username: user.username,
    userId: user.userId,
    language: user.language
  }));
  io.emit('userListUpdate', userList);
};

// Socket logic
io.on('connection', (socket) => {
  console.log(`🟢 Socket connected: ${socket.id}`);

  socket.on('userConnected', ({ username, userId, language }) => {
    if (!username || !userId) {
      console.warn(`❌ Invalid user connection: missing username or userId from ${socket.id}`);
      socket.disconnect(true);
      return;
    }

    const existing = usersOnline.get(userId);
    if (existing && existing.socketId !== socket.id) {
      const oldSocket = io.sockets.sockets.get(existing.socketId);
      if (oldSocket) oldSocket.disconnect(true);
    }

    usersOnline.set(userId, { socketId: socket.id, username, userId, language });
    socketIdToUserId.set(socket.id, userId);

    console.log(`✅ User connected: ${username} (${userId}) via socket ${socket.id}`);
    broadcastUserList();
  });

  socket.on("privateMessage", async (data) => {
    const senderUserId = socketIdToUserId.get(socket.id);
    const sender = usersOnline.get(senderUserId);

    if (!senderUserId || !data.recipientId || !data.text) {
      console.warn(`⚠️ Invalid message from socket ${socket.id}:`, data);
      return;
    }

    const recipient = usersOnline.get(data.recipientId);
    const timestamp = new Date().toISOString();

    // 1. Translate if recipient is online and language differs
    let translatedText = data.text;
    if (recipient && sender.language !== recipient.language) {
      try {
        translatedText = await translateText(data.text, sender.language, recipient.language);
      } catch (err) {
        console.error("❌ Translation failed, sending original text.");
        translatedText = data.text;
      }
    }

    // 2. Save to DB
    try {
      await Chat.create({
        senderId: senderUserId,
        roomId: null,
        text: data.text,
        translatedText: translatedText,
        languageFrom: sender.language || "en",
        languageTo: recipient?.language || "en",
        createdAt: timestamp
      });
    } catch (err) {
      console.error("❌ Error saving message:", err);
    }

    // 3. Emit to recipient with translated text
    if (recipient) {
      io.to(recipient.socketId).emit("privateMessage", {
        text: translatedText,
        originalText: data.text,
        senderId: senderUserId,
        sender: sender.username,
        recipientId: data.recipientId,
        timestamp,
        translated: sender.language !== recipient.language
      });
    } else {
      socket.emit("messageError", {
        type: "recipient_offline",
        message: `User ${data.recipientId} is currently offline.`,
        recipientId: data.recipientId
      });
    }

    // 4. Emit to sender with original text
    socket.emit("privateMessage", {
      text: data.text,
      senderId: senderUserId,
      sender: sender.username,
      recipientId: data.recipientId,
      timestamp,
      translated: false
    });
  });

  socket.on('disconnect', (reason) => {
    const userId = socketIdToUserId.get(socket.id);
    if (userId) {
      const disconnectedUser = usersOnline.get(userId)?.username || userId;
      usersOnline.delete(userId);
      socketIdToUserId.delete(socket.id);
      console.log(`🔴 User disconnected: ${disconnectedUser} (Socket: ${socket.id}, Reason: ${reason})`);
      broadcastUserList();
    } else {
      console.log(`🔴 Unknown socket disconnected: ${socket.id}`);
    }
  });
});

// ===================== START SERVER =====================
const PORT = process.env.PORT || 5002;
server.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
