const db = require("../config/db");

exports.addReview = (data, callback) => {
  const { user_id, product_id, rating, comment } = data;
  const query = "INSERT INTO reviews (user_id, product_id, rating, comment) VALUES (?, ?, ?, ?)";
  db.query(query, [user_id, product_id, rating, comment], callback);
};

exports.getProductReviews = (product_id, callback) => {
  const query = `
    SELECT r.*, u.username 
    FROM reviews r 
    JOIN users u ON r.user_id = u.user_id 
    WHERE product_id = ?
    ORDER BY r.created_at DESC
  `;
  db.query(query, [product_id], callback);
};

exports.getAverageRating = (product_id, callback) => {
  const query = `
    SELECT AVG(rating) AS averageRating
    FROM reviews
    WHERE product_id = ?
  `;
  db.query(query, [product_id], callback);
};
