import React from "react";
import MapView from "./components/MapView";
import SearchBox from "./components/SearchBox";

function App() {

  const handleSearch = (start, destination) => {
    console.log("Start:", start);
    console.log("Destination:", destination);
  };

  return (
    <div>
      <h1>SafeSphere</h1>
      <SearchBox onSearch={handleSearch} />
      <MapView />
    </div>
  );
}

export default App;