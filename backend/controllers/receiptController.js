const Receipt = require("../models/receiptModel");

exports.createReceipt = (req, res) => {
  const { user_id, username, email, items, total, date } = req.body;

  if (!user_id || !username || !email || !items || !total || !date) {
    return res.status(400).json({ message: "Champs requis manquants." });
  }

  const receipt = {
    user_id,
    username,
    email,
    items: typeof items === "string" ? items : JSON.stringify(items),
    total,
    date,
  };

  Receipt.createReceipt(receipt, (err, result) => {
    if (err) {
      console.error("Erreur lors de la création du reçu :", err);
      return res
        .status(500)
        .json({ message: "Erreur serveur lors de la création du reçu." });
    }

    return res.status(201).json({
      message: "Reçu enregistré avec succès.",
      receipt_id: result.insertId,
    });
  });
};

exports.getUserReceipt = (req, res) => {
  const userId = req.params.id;

  Receipt.getUserReceipt(userId, (err, results) => {
    if (err) {
      console.error("Erreur récupération des reçus :", err);
      return res.status(500).json({ error: "Erreur serveur" });
    }

    res.json(results);
  });
};
