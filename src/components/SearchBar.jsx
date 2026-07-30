import "../styles/search.css";

export default function SearchBar({
  search,

  setSearch,
}) {
  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Search any movie..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </div>
  );
}
