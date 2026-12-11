import { useState, useEffect } from "react";

function SearchBar({ onSearchChange }) {
  const [inputValue, setInputValue] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearchChange(inputValue);
    }, 300);

    // Cleanup timer if inputValue changes before 300ms elapses
    return () => clearTimeout(timer);
  }, [inputValue, onSearchChange]);

  return (
    <div className="search-wrapper">
      <input
        type="text"
        className="search-input"
        placeholder="Search by task title or subject..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
    </div>
  );
}

export default SearchBar;
