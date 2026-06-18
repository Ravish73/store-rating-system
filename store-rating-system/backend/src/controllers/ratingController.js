const Rating = require("../models/Rating");

exports.submitRating = async (req, res) => {
  try {
    const { storeId, rating } = req.body;

    const userId = req.user.id;

    const existingRating = await Rating.findOne({
      where: {
        userId,
        storeId,
      },
    });

    if (existingRating) {
      existingRating.rating = rating;

      await existingRating.save();

      return res.json({
        message: "Rating Updated",
      });
    }

    await Rating.create({
      userId,
      storeId,
      rating,
    });

    res.status(201).json({
      message: "Rating Submitted",
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};
