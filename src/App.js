import React, { useState } from "react";

import Navbar from "./components/Navbar";
import HeroBanner from "./components/HeroBanner";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";
import AddMovieModal from "./components/AddMovieModal";
import TrailerModal from "./components/TrailerModal";
import Footer from "./components/Footer";

import moviesData from "./data/movies";
import "./Styles/App.css";


function App() {
  const [movies, setMovies] = useState(moviesData);

  const [search, setSearch] = useState("");

  const [rating, setRating] = useState("");

  const [selectedMovie, setSelectedMovie] =
    useState(null);

  const addMovie = (movie) => {
    setMovies([...movies, movie]);
  };

  const filteredMovies = movies.filter(
    (movie) =>
      movie.title
        .toLowerCase()
        .includes(search.toLowerCase()) &&
      movie.rating >= rating
  );

  return (
    <div className="app">
      <Navbar />

      <HeroBanner />

      <Filter
        search={search}
        setSearch={setSearch}
        rating={rating}
        setRating={setRating}
      />

      <AddMovieModal addMovie={addMovie} />

      <MovieList
        movies={filteredMovies}
        setSelectedMovie={setSelectedMovie}
      />

      <TrailerModal
        selectedMovie={selectedMovie}
        setSelectedMovie={setSelectedMovie}
      />

      <Footer />
    </div>
  );
}

export default App;