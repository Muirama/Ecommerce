const db = require("../config/db");

exports.addFavorite = (favorite, callback) => {
  const { user_id, product_id } = favorite;
  db.query(
    "INSERT INTO favorites (user_id, product_id) VALUES (?,?) ",
    [user_id, product_id],
    callback
  );
};

exports.getUserFavorites = (userId, callback) => {
  const query = `
    SELECT 
      p.pro_id AS product_id,
      p.pro_name,
      p.pro_price,
      p.image_url
    FROM favorites f
    JOIN products p ON f.product_id = p.pro_id
    WHERE f.user_id = ?
  `;
  db.query(query, [userId], callback);
};

exports.removeFavorite = (favorite, callback) => {
  const { user_id, product_id } = favorite;
  db.query(
    "DELETE FROM favorites WHERE user_id = ? AND product_id = ?",
    [user_id, product_id],
    callback
  );
};

exports.isFavorite = (user_id, product_id, callback) => {
  db.query(
    "SELECT * FROM favorites WHERE user_id = ? AND product_id = ?",
    [user_id, product_id],
    callback
  );
};
