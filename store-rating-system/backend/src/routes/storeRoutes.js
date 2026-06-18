const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const { getStores } = require("../controllers/storeController");

router.get("/", auth, getStores);

module.exports = router;
