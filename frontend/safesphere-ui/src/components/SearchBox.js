import React, { useState } from "react";

function SearchBox({ onSearch }) {
  const [start, setStart] = useState("");
  const [destination, setDestination] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(start, destination);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Start location"
        value={start}
        onChange={(e) => setStart(e.target.value)}
      />

      <input
        placeholder="Destination"
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
      />

      <button type="submit">Find Safe Route</button>
    </form>
  );
}

export default SearchBox;