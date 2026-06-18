const Store = require("../models/Store");
const Rating = require("../models/Rating");
const { Sequelize } = require("sequelize");

exports.getStores = async (req, res) => {
  try {
    const stores = await Store.findAll({
      attributes: [
        "id",
        "name",
        "email",
        "address",
        [Sequelize.fn("AVG", Sequelize.col("Ratings.rating")), "averageRating"],
      ],

      include: [
        {
          model: Rating,
          attributes: [],
        },
      ],

      group: ["Store.id"],
    });

    res.json(stores);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};
