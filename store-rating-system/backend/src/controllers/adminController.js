const User = require("../models/User");
const Store = require("../models/Store");
const Rating = require("../models/Rating");

exports.dashboard = async (req, res) => {
  const totalUsers = await User.count();

  const totalStores = await Store.count();

  const totalRatings = await Rating.count();

  res.json({
    totalUsers,
    totalStores,
    totalRatings,
  });
};
exports.addStore = async (req, res) => {
  try {
    const { name, email, address } = req.body;

    const store = await Store.create({
      name,
      email,
      address,
    });

    res.status(201).json({
      message: "Store Added Successfully",
      store,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};
exports.getStores = async (req, res) => {
  const stores = await Store.findAll();

  res.json(stores);
};
