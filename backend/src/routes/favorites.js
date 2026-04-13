const express = require("express");
const router = express.Router();
const { getFavorites, toggleFavorite } = require("../controllers/favoriteController");
const authMiddleware = require("../middlewares/authMiddleware");

router.use(authMiddleware);

router.get("/", getFavorites);
router.post("/toggle", toggleFavorite);

module.exports = router;