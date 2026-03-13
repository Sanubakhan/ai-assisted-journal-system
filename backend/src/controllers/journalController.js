const Journal = require("../models/journalModel");
const emotionService = require("../services/emotionService");


// create journal entry
async function createJournal(req, res) {

  try {
     const { userId, ambience, text, emotion, keywords } = req.body;

    const journal = new Journal({
             userId,
             ambience,
             text,
             emotion,
             keywords
});;

    await journal.save();

    res.json(journal);

  } catch (error) {
    res.status(500).json({error: error.message});
  }

};



// get all entries
async function getEntries(req, res) {

  try {

    const entries = await Journal.find({
      userId: req.params.userId
    });

    res.json(entries);

  } catch (error) {
    res.status(500).json({error: error.message});
  }

};

async function analyzeEmotion(req, res) {

    try {
    const { text } = req.body;

    const result = await emotionService.analyzeEmotion(text);

    const parsed = JSON.parse(result);

    res.json(parsed);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

async function getinsights(req, res) {

   try {

    const { userId } = req.params;

    const entries = await Journal.find({ userId });

    const totalEntries = entries.length;

    // Count emotions
    const emotionCount = {};
    const ambienceCount = {};
    let keywords = [];

    entries.forEach(entry => {

      if (entry.emotion) {
        emotionCount[entry.emotion] =
          (emotionCount[entry.emotion] || 0) + 1;
      }

      if (entry.ambience) {
        ambienceCount[entry.ambience] =
          (ambienceCount[entry.ambience] || 0) + 1;
      }

      if (entry.keywords) {
        keywords = keywords.concat(entry.keywords);
      }

    });

    // Find top emotion
    const topEmotion = Object.keys(emotionCount).reduce(
      (a, b) => emotionCount[a] > emotionCount[b] ? a : b,
      Object.keys(emotionCount)[0]
    );

    
    const mostUsedAmbience = Object.keys(ambienceCount).reduce(
      (a, b) => ambienceCount[a] > ambienceCount[b] ? a : b,
      Object.keys(ambienceCount)[0]
    );

    const recentKeywords = keywords.slice(-5);

    res.json({
      totalEntries,
      topEmotion,
      mostUsedAmbience,
      recentKeywords
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
module.exports = {
  createJournal,
  getEntries,
  analyzeEmotion,
  getinsights
};