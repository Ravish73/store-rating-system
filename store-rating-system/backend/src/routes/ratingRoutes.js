const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const { submitRating } = require("../controllers/ratingController");

router.post("/submit", auth, submitRating);

module.exports = router;
