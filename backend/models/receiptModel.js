const db = require("../config/db");

exports.createReceipt = (receipt, callback) => {
  const { user_id, username, email, items, total, date } = receipt;
  db.query(
    "INSERT INTO receipts (user_id, username, email, items, total, date) VALUES (?,?,?,?,?,?)",
    [user_id, username,email, items,total,date],
    callback
  );
};

exports.getUserReceipt = (id, callback) => {
  db.query("SELECT * FROM receipts WHERE user_id = ?", [id], (err, results) => {
    if (err) return callback(err);
    callback(null, results);
  })
};