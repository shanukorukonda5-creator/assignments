import { useState, useEffect } from "react";
import { useTasks } from "../context/TaskContext";

function SearchBar() {
  const { setSearchQuery } = useTasks();
  const [inputValue, setInputValue] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(inputValue);
    }, 300);
    return () => clearTimeout(timer);
  }, [inputValue, setSearchQuery]);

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
