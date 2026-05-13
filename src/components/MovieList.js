import React from "react";
import MovieCard from "./MovieCard";

function MovieList({ movies, setSelectedMovie }) {
  return (
    <div className="movie-grid">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          movie={movie}
          setSelectedMovie={setSelectedMovie}
        />
      ))}
    </div>
  );
}

export default MovieList;