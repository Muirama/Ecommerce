const Review = require("../models/reviewModel");

exports.addReview = (req, res) => {
  Review.addReview(req.body, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.status(201).json({ message: "Avis ajouté avec succès" });
  });
};

exports.getProductReviews = (req, res) => {
  const { productId } = req.params;
  Review.getProductReviews(productId, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.status(200).json(results);
  });
};

exports.getAverageRating = (req, res) => {
  const { productId } = req.params;
  Review.getAverageRating(productId, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    const average = results[0].averageRating;
    res.status(200).json({ averageRating: average });
  });
};
