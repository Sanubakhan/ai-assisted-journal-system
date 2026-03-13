import { useState, useEffect } from "react";
import axios from "axios";

export default function App() {

  const [text, setText] = useState("");
  const [ambience, setAmbience] = useState("forest");
  const [emotionData, setEmotionData] = useState(null);
  const [entries, setEntries] = useState([]);
  const [insights, setInsights] = useState(null);
  const [showInsights, setShowInsights] = useState(false);

  const userId = "123";

  // Analyze emotion
  const analyzeEmotion = async () => {
    const res = await axios.post(
      "http://localhost:5000/api/journal/analyze",
      { text }
    );

    setEmotionData(res.data);
  };

  // Save journal entry
  const saveJournal = async () => {

    await axios.post(
      "http://localhost:5000/api/journal",
      {
        userId,
        ambience,
        text,
        emotion: emotionData?.emotion,
        keywords: emotionData?.keywords
      }
    );

    fetchEntries();
    setText("");
  };

  // Fetch entries
  const fetchEntries = async () => {

    const res = await axios.get(
      `http://localhost:5000/api/journal/${userId}`
    );

    setEntries(res.data);
  };

  // Fetch insights
  const fetchInsights = async () => {

    const res = await axios.get(
      `http://localhost:5000/api/journal/insights/${userId}`
    );

    setInsights(res.data);
    setShowInsights(true);
  };

  useEffect(() => {
    fetchEntries();
  }, []);

  return (

    <div className="min-h-screen bg-zinc-900 text-white p-10">

      <div className="max-w-3xl mx-auto">

        <h1 className="text-3xl font-bold mb-6">
          AI Journal
        </h1>

        <div className="bg-zinc-800 p-6 rounded-xl mb-6">

          <select
            value={ambience}
            onChange={(e) => setAmbience(e.target.value)}
            className="bg-zinc-700 p-2 rounded mb-4"
          >
            <option value="forest">Forest</option>
            <option value="ocean">Ocean</option>
            <option value="mountain">Mountain</option>
          </select>

          <textarea
            className="w-full bg-zinc-700 p-3 rounded mb-4"
            rows="4"
            placeholder="Write your journal..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <div className="flex gap-3">

            <button
              onClick={analyzeEmotion}
              className="bg-purple-600 px-4 py-2 rounded hover:bg-purple-500"
            >
              Analyze Emotion
            </button>

            <button
              onClick={saveJournal}
              className="bg-green-600 px-4 py-2 rounded hover:bg-green-500"
            >
              Save Entry
            </button>

            <button
              onClick={fetchInsights}
              className="bg-blue-600 px-4 py-2 rounded hover:bg-blue-500"
            >
              View Insights
            </button>

          </div>

        </div>

        {/* Emotion Analysis */}

        {emotionData && (

          <div className="bg-zinc-800 p-6 rounded-xl mb-6">

            <h2 className="text-xl mb-2">Emotion Analysis</h2>

            <p>
              <span className="text-purple-400">Emotion:</span> {emotionData.emotion}
            </p>

            <p>
              <span className="text-purple-400">Keywords:</span>{" "}
              {emotionData.keywords.join(", ")}
            </p>

            <p className="mt-2 text-gray-300">
              {emotionData.summary}
            </p>

          </div>

        )}

        {/* Insights */}

        {showInsights && insights && (

          <div className="bg-zinc-800 p-6 rounded-xl mb-6">

            <h2 className="text-xl mb-3">Insights</h2>

            <p>Total Entries: {insights.totalEntries}</p>
            <p>Top Emotion: {insights.topEmotion}</p>
            <p>Most Used Ambience: {insights.mostUsedAmbience}</p>
            <p>Recent Keywords: {insights.recentKeywords.join(", ")}</p>

          </div>

        )}

        {/* Previous Entries */}

        <div className="bg-zinc-800 p-6 rounded-xl">

          <h2 className="text-xl mb-4">Previous Entries</h2>

          {entries.map((entry) => (

            <div
              key={entry._id}
              className="border-b border-zinc-700 py-2"
            >

              <p>{entry.text}</p>

              <span className="text-sm text-gray-400">

                {entry.ambience === "forest" && "🌲 Forest"}
                {entry.ambience === "ocean" && "🌊 Ocean"}
                {entry.ambience === "mountain" && "⛰️ Mountain"}

              </span>

            </div>

          ))}

        </div>

      </div>

    </div>

  );

}