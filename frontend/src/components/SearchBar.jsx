const SearchBar = ({ value, onChange }) => {
  return (
    <input
      type="text"
      placeholder="Search movies..."
      value={value}
      onChange={onChange}
      className="w-full rounded-lg border border-gray-700 bg-[#1c1c1c] px-5 py-4 text-white outline-none focus:border-red-500"
    />
  );
};

export default SearchBar;
