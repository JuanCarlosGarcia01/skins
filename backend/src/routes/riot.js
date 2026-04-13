const express = require("express");
const router = express.Router();
const { getAccountByRiotId } = require("../controllers/riotController");

// SACAMOS temporalmente el authMiddleware
// const authMiddleware = require("../middlewares/authMiddleware");
// router.use(authMiddleware);

router.get("/account/:gameName/:tagLine", getAccountByRiotId);

module.exports = router;