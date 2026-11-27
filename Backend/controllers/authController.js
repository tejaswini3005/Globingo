const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// ✅ Signup Controller
exports.signupController = async (req, res) => {
  try {
    console.log("Received Signup Data:", req.body);

    const { username, email, password, language } = req.body;

    if (!username || !email || !password || !language) {
      return res.status(400).json({ message: 'All fields are required.' });
    }
    if (username.length < 6) {
      return res.status(400).json({ message: 'Username must be at least 6 characters.' });
    }
    if (password.length < 8) {
      return res.status(400).json({ message: 'Password must be at least 8 characters.' });
    }
    if (!/.+@.+\..+/.test(email)) {
      return res.status(400).json({ message: 'Please enter a valid email address.' });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: 'User with this email already exists.' });
    }

    const existingUsername = await User.findOne({ username });
    if (existingUsername) {
      return res.status(400).json({ message: 'Username is already taken.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({ username, email, password: hashedPassword, language });
    await newUser.save();

    console.log("✅ New user saved:", newUser.email);

    res.status(201).json({
      message: 'Account created successfully!',
      user: {
        _id: newUser._id,
        username: newUser.username,
        email: newUser.email,
        language: newUser.language
      }
    });
  } catch (err) {
    console.error('Signup Error:', err);
    if (err.code === 11000) {
      return res.status(400).json({ message: 'Duplicate field error.' });
    }
    res.status(500).json({ message: 'Server error during signup process.' });
  }
};

// ✅ Login Controller
exports.loginController = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials: User not found.' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials: Incorrect password.' });
    }

    if (!process.env.JWT_SECRET) {
      return res.status(500).json({ message: 'Server error: JWT_SECRET not set.' });
    }
user.lastLogin = new Date();
await user.save();

    const token = jwt.sign(
      { id: user._id, username: user.username },
      process.env.JWT_SECRET,
      { expiresIn: '2d' }
    );

    res.cookie('auth_token', token, {
      httpOnly: true,
      secure: false,
      sameSite: 'Lax',
      maxAge: 2 * 24 * 60 * 60 * 1000 // 2 days
    });

    res.status(200).json({
      message: 'Login successful',
      token,
      user: {
        _id: user._id,
        username: user.username,
        email: user.email,
        language: user.language
      }
    });
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Server error during login process.' });
  }
};

// ✅ Get Profile Controller
exports.getProfileController = async (req, res) => {
  try {
    const userId = req.params.userId;

    const user = await User.findById(userId).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    res.status(200).json(user);
  } catch (err) {
    console.error("Profile fetch error:", err);
    res.status(500).json({ message: 'Server error while fetching profile.' });
  }
};

// ✅ Update Profile Controller
exports.updateProfileController = async (req, res) => {
  try {
    const userId = req.params.userId;
    const { username, language } = req.body;

    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    user.username = username || user.username;
    user.language = language || user.language;

    await user.save();

    res.status(200).json({
      message: 'Profile updated successfully.',
      user: {
        _id: user._id,
        username: user.username,
        email: user.email,
        language: user.language
      }
    });
  } catch (err) {
    console.error("Profile update error:", err);
    res.status(500).json({ message: 'Server error while updating profile.' });
  }
};
