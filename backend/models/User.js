const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    minlength: 3
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  profilePic: {
    type: String,
    default: ""
  },
  about: {
    type: String,
    default: "Hey there! I am using this app."
  }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
