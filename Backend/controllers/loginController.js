
// const express = require('express');
// const router = express.Router();
// const User = require('../models/User'); // Correct path to your User model
// const bcrypt = require('bcryptjs');
// const jwt = require('jsonwebtoken');


// exports.loginController =
//  async (req, res) => {
  
//     const { email, password } = req.body;
// try {
//     const user = await User.findOne({ email });
//     if (!user) {
//       return res.status(400).json({ message: 'Invalid credentials: User not found.' });
//     }

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) {
//       return res.status(400).json({ message: 'Invalid credentials: Incorrect password.' });
//     }

//     if (!process.env.JWT_SECRET) {
//       return res.status(500).json({ message: 'Server config error: JWT_SECRET not set.' });
//     }

//     const token = jwt.sign(
//       { id: user._id, username: user.username },
//       process.env.JWT_SECRET,
//       { expiresIn: '2d' }
//     );
//   res.cookie('auth_token', token, {
//       httpOnly: true,
//       secure: false, // true in production with HTTPS
//       sameSite: 'Lax',
//       maxAge: 2 * 24 * 60 * 60 * 1000 // 2 days
      
//     });

//     res.status(200).json({
//       message: 'Login successful',
//       token,
//       user: {
//         id: user._id,
//         username: user.username,
//         email: user.email,
//         language: user.language
//       }
//     });
//   } catch (err) {
//     console.error('Login error:', err);
//     res.status(500).json({ message: 'Server error during login process.' });
//   }
// }

