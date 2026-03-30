function SearchBar({ setSearch }) {
  return (
    <input
      type="text"
      placeholder="Tìm kiếm..."
      className="w-full p-3 rounded-xl border"
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}

export default SearchBar;