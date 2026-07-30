import MovieCard from "./MovieCard";

export default function MovieGrid({
  movies,
  lastMovieRef,
}) {
  return (
    <>
    <div className="movie-grid">
      {movies.map((movie, index) => {
        if (index === movies.length - 1) {
          return (
            <div
              key={movie.id}
              ref={lastMovieRef}
            >
              <MovieCard movie={movie} />
            </div>
          );
        }

        return (
          <MovieCard
            key={movie.id}
            movie={movie}
          />
        );
      })}
    </div>
    <div style={{ height: "40px" }}></div>
    </>
  );
}