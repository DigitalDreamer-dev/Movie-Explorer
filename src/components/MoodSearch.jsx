import { useState } from "react";
import { getMovieFromMood } from "../services/gemini";
import "../styles/MoodSearch.css";

export default function MoodSearch({ onMovieFound }) {
  const [mood, setMood] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    if (!mood.trim()) return;

    setLoading(true);

    const movie = await getMovieFromMood(mood);

    onMovieFound(movie);

    setLoading(false);
  }

  return (
    <div className="mood-search-container">
      <h2>✨ AI Mood Matcher</h2>

      <p>Describe your mood and let Gemini recommend a movie.</p>

      <div className="mood-search">
        <input
          type="text"
          placeholder="Describe your mood..."
          value={mood}
          onChange={(e) => setMood(e.target.value)}
        />

        <button onClick={handleClick}>
          {loading ? "Thinking..." : "✨ Find Movie"}
        </button>
      </div>
    </div>
  );
}
