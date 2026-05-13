import React from "react";
import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";

function MovieCard({ movie, setSelectedMovie }) {
  return (
    <motion.div
      className="movie-card"
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
    >
      <img src={movie.posterURL} alt={movie.title} />

      <div className="movie-info">
        <h3>{movie.title}</h3>

        <p>{movie.description}</p>

        <div className="rating">
          {[...Array(movie.rating)].map((_, i) => (
            <FaStar key={i} color="gold" />
          ))}
        </div>

        <button onClick={() => setSelectedMovie(movie)}>
          Watch Trailer
        </button>
      </div>
    </motion.div>
  );
}

export default MovieCard;