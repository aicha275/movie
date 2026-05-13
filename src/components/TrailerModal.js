import React from "react";

function TrailerModal({ selectedMovie, setSelectedMovie }) {
  if (!selectedMovie) return null;

  return (
    <div
      className="modal"
      onClick={() => setSelectedMovie(null)}
    >
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <iframe
          width="100%"
          height="400"
          src={selectedMovie.trailer}
          title={selectedMovie.title}
          allowFullScreen
        ></iframe>
      </div>
    </div>
  );
}

export default TrailerModal;