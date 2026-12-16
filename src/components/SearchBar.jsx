import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SearchBar() {
  const [searchTerm, setSearchTerm] = useState("");

  const navigate = useNavigate();

  const handleSearch = (event) => {
    event.preventDefault();

    const trimmedSearch = searchTerm.trim();

    if (!trimmedSearch) {
      return;
    }

    navigate(`/shop?search=${encodeURIComponent(trimmedSearch)}`);
  };

  return (
    <form
      onSubmit={handleSearch}
      className="flex w-full max-w-md items-center overflow-hidden rounded-full border border-purple-200 bg-white focus-within:border-purple-500"
    >
      <input
        type="text"
        value={searchTerm}
        onChange={(event) => setSearchTerm(event.target.value)}
        placeholder="Search kids' clothing..."
        className="min-w-0 flex-1 px-5 py-3 text-sm text-gray-700 outline-none placeholder:text-gray-400"
      />

      <button
        type="submit"
        className="px-5 py-3 text-sm font-semibold text-purple-600 transition hover:bg-purple-50"
      >
        Search
      </button>
    </form>
  );
}

export default SearchBar;