const Favorite = require("../models/favoriteModel");

exports.addFavorite = (req, res) => {
  Favorite.addFavorite(req.body, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.status(201).json({ message: "Produit ajouté", id: result.insertId });
  });
};

exports.removeFavorite = (req, res) => {
  Favorite.removeFavorite(req.body, (err) => {
    if (err) return res.status(500).json({ error: err });
    res.status(200).json({ message: "Produit retiré des favoris" });
  });
};

exports.getUserFavorites = (req, res) => {
  const { userId } = req.params;
  Favorite.getUserFavorites(userId, (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.status(200).json(results);
  });
};

exports.checkFavorite = (req, res) => {
  const { user_id, product_id } = req.query;
  Favorite.isFavorite(user_id, product_id, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.status(200).json({ isFavorite: result.length > 0 });
  });
};
