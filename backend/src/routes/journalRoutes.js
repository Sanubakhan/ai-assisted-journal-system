const express = require("express");
const router = express.Router();

const journalController = require("../controllers/journalController");



router.post("/", journalController.createJournal);

router.get("/:userId", journalController.getEntries);
router.post("/analyze", journalController.analyzeEmotion);
router.get("/insights/:userId", journalController.getinsights);

module.exports = router;