const express = require("express");
const router = express.Router();
const reviewController = require("../controllers/reviewController")

router.post("/add", reviewController.addReview);
router.get("/product/:productId", reviewController.getProductReviews);
router.get("/product/:productId/average", reviewController.getAverageRating);

module.exports = router;