const db = require("../config/db");

exports.createUser = (user, callback) => {
  const { username, email, hashedPassword } = user;
  db.query(
    "INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
    [username, email, hashedPassword],
    callback
  );
};

exports.findUserByEmail = (email, callback) => {
  db.query("SELECT * FROM users WHERE email = ?", [email], callback);
};
