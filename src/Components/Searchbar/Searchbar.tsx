/* ============================================
   SearchBar.tsx
   Props to add:
   - value: string
   - onChange: (value: string) => void
   - onSearch: () => void
   ============================================ */

import './SearchBar.css'

function SearchBar() {
  return (
    <div className="search-section">
      <div className="search-row">
        <input
          className="search-input"
          type="text"
          placeholder="Search recipes... e.g. chicken, pasta, soup"
        />
        <button className="search-btn">Search</button>
      </div>
    </div>
  )
}

export default SearchBar