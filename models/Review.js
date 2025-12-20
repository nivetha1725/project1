const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
    movieName: { type: String, required: true },
    reviewText: { type: String, required: true },
    rating: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Review", reviewSchema);
