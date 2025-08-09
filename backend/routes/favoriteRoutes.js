const express = require("express");
const router = express.Router();
const favoriteController = require("../controllers/favoriteController");

router.post("/add_favorites", favoriteController.addFavorite);
router.delete("/remove_favorites", favoriteController.removeFavorite);
router.get("/get_favorites/:userId", favoriteController.getUserFavorites);
router.get("/ckeck_favorites", favoriteController.checkFavorite);

module.exports = router;
