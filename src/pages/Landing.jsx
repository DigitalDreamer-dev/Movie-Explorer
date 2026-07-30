import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaGlobe } from "react-icons/fa";

import { fetchPopularMovies } from "../services/tmdb";

import "../styles/landing.css";

export default function Landing() {
  const navigate = useNavigate();
  const [fade, setFade] = useState(false);
  const [background, setBackground] = useState("");

  useEffect(() => {
    loadBackground();

    const interval = setInterval(() => {
      loadBackground();
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  async function loadBackground() {
    try {
      setFade(false);

      const data = await fetchPopularMovies();

      const random =
        data.results[Math.floor(Math.random() * data.results.length)];

      setTimeout(() => {
        setBackground(
          `https://image.tmdb.org/t/p/original${random.backdrop_path}`,
        );
        setFade(true);
      }, 250);
    } catch (err) {
      console.log(err);
    }
  }

  return (
    <div
      className={`landing ${fade ? "show" : ""}`}
      style={{
        backgroundImage: `url(${background})`,
      }}
    >
      <div className="overlay">
        <nav className="landing-nav">
          <h1 className="landing-logo">JuzzWatch</h1>

          <div className="nav-right">
            <button className="language-btn">
              <FaGlobe />
              English
            </button>

            <button className="signin-btn" onClick={() => navigate("/browse")}>
              Let's Go
            </button>
          </div>
        </nav>

        <div className="landing-hero">
          <h1>
            Unlimited movies,
            <br />
            shows and more
          </h1>

          <h3>Discover thousands of movies instantly.</h3>

          <p>Search • Save Favorites • AI Mood Matcher</p>

          <button className="landing-btn" onClick={() => navigate("/browse")}>
            Let's Go →
          </button>
        </div>
      </div>
    </div>
  );
}
