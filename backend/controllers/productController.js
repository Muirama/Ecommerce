const Product = require("../models/productModel");

exports.getProducts = (req, res) => {
  Product.getAllProducts((err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

exports.getProductById = (req, res) => {
  const id = req.params.id;
  Product.getProductById(id, (err, product) => {
    if (err) return res.status(500).json({ error: err });
    if (!product) return res.status(404).json({ message: "Produit non trouvé" });
    res.json(product);
  });
};

exports.createProduct = (req, res) => {
  Product.createProduct(req.body, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.status(201).json({ message: "Produit ajouté", id: result.insertId });
  });
};
