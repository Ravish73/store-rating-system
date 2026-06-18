const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const role = require("../middleware/roleMiddleware");

const { dashboard } = require("../controllers/adminController");

router.get("/dashboard", auth, role("ADMIN"), dashboard);

module.exports = router;
const { dashboard, addStore } = require("../controllers/adminController");

router.post("/stores", auth, role("ADMIN"), addStore);

router.get("/stores", auth, role("ADMIN"), getStores);
