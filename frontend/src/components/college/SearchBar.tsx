// frontend/src/components/college/SearchBar.tsx
const SearchBar = ({ onSearch }) => (
  <div className="search-container">
    <input 
      type="text" 
      placeholder="Search colleges..." 
      onChange={(e) => onSearch(e.target.value)}
      className="search-input"
    />
  </div>
);
