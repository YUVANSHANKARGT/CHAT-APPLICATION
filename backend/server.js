const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');
const authRoutes = require('./routes/authRoutes');
const messageRoutes = require('./routes/messageRoutes');
const userRoutes = require('./routes/userRoutes');

const { app, server } = require('./socket/socket');

dotenv.config();

const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: "10mb" })); // to parse the incoming requests with JSON payloads (from req.body)

app.use('/api/auth', authRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/users', userRoutes);

const __dirname_core = path.resolve();

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname_core, "../frontend/dist")));

  app.get(/.*/, (req, res) => {
    res.sendFile(path.join(__dirname_core, "../frontend/dist/index.html"));
  });
}

// Connect to MongoDB and start server
mongoose.connect(process.env.MONGODB_URI).then(() => {
  console.log("Connected to MongoDB");
  server.listen(PORT, () => {
    console.log(`Server Running on port ${PORT}`);
  });
}).catch((err) => {
  console.log("Error connecting to MongoDB: ", err.message);
});
