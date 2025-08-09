const express = require("express");
const router = express.Router();
const receiptController = require("../controllers/receiptController")

router.post("/receipt", receiptController.createReceipt);
router.get("/receipt/:id", receiptController.getUserReceipt);

module.exports = router;