const db = require("../config/db");

exports.getAllProducts = (callback) => {
  db.query("SELECT * FROM products", callback);
};

exports.getProductById = (id, callback) => {
  db.query("SELECT * FROM products WHERE pro_id = ?", [id], (err, results) => {
    if (err) return callback(err);
    if (results.length === 0) return callback(null, null);
    callback(null, results[0]);
  });
};

exports.createProduct = (product, callback) => {
  const { name, price, image_url } = product;
  db.query(
    "INSERT INTO products (pro_name, pro_price, image_url) VALUES (?, ?, ?)",
    [name, price, image_url],
    callback
  );
};
