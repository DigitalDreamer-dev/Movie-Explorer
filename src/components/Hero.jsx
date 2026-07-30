import "../styles/hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="overlay">
        <div className="hero-overlay">
          <h1>Unlimited Movies.</h1>

          <h2>Discover your next favorite film.</h2>

          <p>
            Browse trending movies, search instantly,
            save your favorites, and let AI recommend
            the perfect movie for your mood.
          </p>
        </div>
      </div>
    </section>
  );
}