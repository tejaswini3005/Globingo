// const express = require('express');
// const router = express.Router();
// const User = require('../models/User'); // Correct path to your User model
// const bcrypt = require('bcryptjs');
// const jwt = require('jsonwebtoken');

// exports.signupController = 
// async (req, res) => {
//   try {
//     const { username, email, password, language } = req.body;

//     if (!username || !email || !password || !language) {
//       return res.status(400).json({ message: 'All fields are required.' });
//     }
//     if (username.length < 6) {
//       return res.status(400).json({ message: 'Username must be at least 6 characters.' });
//     }
//     if (password.length < 8) {
//       return res.status(400).json({ message: 'Password must be at least 8 characters.' });
//     }
//     if (!/.+@.+\..+/.test(email)) {
//       return res.status(400).json({ message: 'Please enter a valid email address.' });
//     }

//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({ message: 'User with this email already exists.' });
//     }

//     const existingUsername = await User.findOne({ username });
//     if (existingUsername) {
//       return res.status(400).json({ message: 'Username is already taken.' });
//     }

//     const hashedPassword = await bcrypt.hash(password, 10);

//     const newUser = new User({
//       username,
//       email,
//       password: hashedPassword,
//       language
//     });

//     await newUser.save();

//     res.status(201).json({ message: 'Account created successfully!' });

//   } catch (err) {
//     console.error('Signup Error:', err);

//     if (err.code === 11000) {
//       return res.status(400).json({ message: 'Duplicate field error.' });
//     }

//     res.status(500).json({
//       message: 'Server error during signup process. Please try again later.',
//     });
//   }
// };

