/* ============================================
   SearchBar.tsx
   Props to add:
   - value: string
   - onChange: (value: string) => void
   - onSearch: () => void
   ============================================ */

import { useState } from "react";
import "./Searchbar.css"

type SearchBarProps = {
  setMealName: (value: string) => void;
};

function SearchBar({ setMealName }: SearchBarProps) {
  const [input, setInput] = useState<string>("");

  function getInput(event: React.ChangeEvent<HTMLInputElement>) {
    const text = event.target.value;
    setInput(text);
  }

  function searchButton() {
    setMealName(input);
    setTimeout(() => {
      setInput("")
    }, 500);

  }

  function handleEnter(event: React.KeyboardEvent<HTMLInputElement>){
    if(event.key==="Enter"){
      searchButton()
    }
  }

  return (
    <div className="search-section">
      <div className="search-row">
        <input
          value={input}
          className="search-input"
          type="text"
          placeholder="Search recipes... e.g. chicken, pasta, soup"
          onChange={getInput}
          onKeyDown={handleEnter}
        />

        <button 
          className="search-btn"
          onClick={searchButton}
        >Search</button>
      </div>
    </div>
  );
}

export default SearchBar;
