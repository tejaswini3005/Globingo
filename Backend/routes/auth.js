const express = require('express');
const router = express.Router();
const {
  signupController,
  loginController,
  getProfileController,   // ✅ NEW
  updateProfileController // ✅ NEW
} = require('../controllers/authController');

router.post('/signup', signupController);
router.post('/login', loginController);

// ✅ Add this GET route for fetching profile
router.get('/profile/:userId', getProfileController);

// ✅ Add this PUT route for updating profile
router.put('/profile/:userId', updateProfileController);

module.exports = router;
