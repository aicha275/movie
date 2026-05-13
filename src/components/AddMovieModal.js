import React, { useState } from "react";

function AddMovieModal({ addMovie }) {
  const [movie, setMovie] = useState({
    title: "",
    description: "",
    posterURL: "",
    rating: "",
    trailer: "",
  });

  const handleSubmit = () => {
    addMovie({
      ...movie,
      id: Date.now(),
    });

    setMovie({
      title: "",
      description: "",
      posterURL: "",
      rating: "",
      trailer: "",
    });
  };

  return (
    <div className="add-movie">
      <input
        type="text"
        placeholder="Title"
        onChange={(e) =>
          setMovie({ ...movie, title: e.target.value })
        }
      />

      <input
        type="text"
        placeholder="Poster URL"
        onChange={(e) =>
          setMovie({
            ...movie,
            posterURL: e.target.value,
          })
        }
      />

      <input
        type="text"
        placeholder="Trailer URL"
        onChange={(e) =>
          setMovie({
            ...movie,
            trailer: e.target.value,
          })
        }
      />

      <input
        type="number"
        placeholder="Rating"
        onChange={(e) =>
          setMovie({ ...movie, rating: e.target.value })
        }
      />

      <button onClick={handleSubmit}>
        Add Movie
      </button>
    </div>
  );
}

export default AddMovieModal;