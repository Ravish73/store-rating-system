require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Store Rating System Running");
});

module.exports = app;
const authRoutes = require("./routes/authRoutes");

app.use("/api/auth", authRoutes);
const adminRoutes = require("./routes/adminRoutes");

app.use("/api/admin", adminRoutes);
const ratingRoutes = require("./routes/ratingRoutes");

app.use("/api/ratings", ratingRoutes);
const storeRoutes = require("./routes/storeRoutes");

app.use("/api/stores", storeRoutes);
