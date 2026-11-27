const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
    minlength: 3
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    match: [/.+@.+\..+/, 'Please enter a valid email address']
  },
  password: {
    type: String,
    required: true,
    minlength: 8
  },
  language: {
    type: String,
    required: true,
    default: 'en'
  },
  lastLogin: {
    type: Date,
    default: null
  }
}, { timestamps: true }); // includes createdAt and updatedAt

module.exports = mongoose.model('User', userSchema);
