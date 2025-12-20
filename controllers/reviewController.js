const MovieReview = require("../models/movieReview");

// CREATE review
exports.addReview = async (req, res) => {
  try {
    const review = await MovieReview.create(req.body);
    res.status(201).json(review);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// READ all reviews
exports.getReviews = async (req, res) => {
  try {
    const reviews = await MovieReview.find();
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE review
exports.updateReview = async (req, res) => {
  try {
    const updated = await MovieReview.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// DELETE review
exports.deleteReview = async (req, res) => {
  try {
    await MovieReview.findByIdAndDelete(req.params.id);
    res.json({ message: "Review deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
