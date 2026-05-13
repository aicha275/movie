import React from "react";

function Filter({
  search,
  setSearch,
  rating,
  setRating,
}) {
  return (
    <div className="filter">
      <input
        type="text"
        placeholder="Search movie..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={rating}
        onChange={(e) => setRating(e.target.value)}
      >
        <option value="">All Ratings</option>
        <option value="1">1+</option>
        <option value="2">2+</option>
        <option value="3">3+</option>
        <option value="4">4+</option>
        <option value="5">5</option>
      </select>
    </div>
  );
}

export default Filter;