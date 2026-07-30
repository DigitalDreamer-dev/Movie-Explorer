import { useState, useEffect } from "react";
import MoodSearch from "../components/MoodSearch";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import MovieGrid from "../components/MovieGrid";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";
import { fetchPopularMovies, searchMovies } from "../services/tmdb";

import useDebounce from "../hooks/useDebounce";
import useInfiniteScroll from "../hooks/useInfiniteScroll";

export default function Home() {
  const [movies, setMovies] = useState([]);

  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);

  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    setMovies([]);

    setPage(1);
  }, [debouncedSearch]);

  useEffect(() => {
    loadMovies();
  }, [page, debouncedSearch]);

  async function loadMovies() {
    try {
      setError("");
      setLoading(true);

      let data;

      if (debouncedSearch === "") {
        data = await fetchPopularMovies(page);
      } else {
        data = await searchMovies(debouncedSearch, page);
      }

      setMovies((prev) => {
        const all = [...prev, ...data.results];

        const unique = all.filter(
          (movie, index, self) =>
            index === self.findIndex((m) => m.id === movie.id),
        );

        return unique;
      });
    } catch (err) {
      console.log(err);
      setError("Unable to fetch movies.");
    } finally {
      setLoading(false);
    }
  }
  
  const lastMovieRef = useInfiniteScroll(() => {
    if (!loading) {
      setPage((prev) => prev + 1);
    }
  });
 return (
  <>
    <Navbar />

    <Hero />

    <SearchBar
      search={search}
      setSearch={setSearch}
    />
    <MoodSearch onMovieFound={setSearch} />
    {error && (
      <div className="error">
        {error}
      </div>
    )}

    {movies.length === 0 && !loading ? (
      <EmptyState />
    ) : (
      <MovieGrid
        movies={movies}
        lastMovieRef={lastMovieRef}
      />
    )}

    {loading && <Loader />}
  </>
);
}
