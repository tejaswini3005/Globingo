const express = require("express");
const router = express.Router();
const { getUserStats } = require("../controllers/statsController");
// optional, to get user from token

router.get("/user/:userId", getUserStats); // GET /stats/user/123

module.exports = router;
