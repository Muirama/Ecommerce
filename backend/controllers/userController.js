// const bcrypt = require("bcrypt");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/userModel");

const SECRET_KEY = process.env.SECRET_KEY;

exports.signup = (req, res) => {
  const { username, email, password } = req.body;
  bcrypt.hash(password, 10, (err, hashedPassword) => {
    if (err) return res.status(500).json({ error: err });

    User.createUser({ username, email, hashedPassword }, (err, result) => {
      if (err) return res.status(500).json({ error: err });
      const userId = result.insertId;
      const token = jwt.sign({ id: userId, email }, SECRET_KEY, {
        expiresIn: "2h",
      });
      res.status(201).json({
        message: "Utilisateur inscrit",
        token,
        user: {
          id: userId,
          username,
          email,
        },
      });
    });
  });
};

exports.login = (req, res) => {
  const { email, password } = req.body;

  User.findUserByEmail(email, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    if (results.length === 0)
      return res.status(404).json({ message: "Email non trouvé" });

    const user = results[0];
    bcrypt.compare(password, user.password, (err, isMatch) => {
      if (err) return res.status(500).json({ error: err });
      if (!isMatch)
        return res.status(401).json({ message: "Mot de passe incorrect" });

      const token = jwt.sign(
        { id: user.user_id, email: user.email },
        SECRET_KEY,
        {
          expiresIn: "2h",
        }
      );
      res.json({
        message: "Connexion réussie",
        token,
        user: {
          id: user.user_id,
          username: user.username,
          email: user.email,
        },
      });
    });
  });
};
