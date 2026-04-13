const express = require("express");
const router = express.Router();
const { getMatches, addMatch, deleteMatch } = require("../controllers/matchController");
const authMiddleware = require("../middlewares/authMiddleware");

router.use(authMiddleware);

router.get("/", getMatches);
router.post("/", addMatch);
router.delete("/:id", deleteMatch);

module.exports = router;