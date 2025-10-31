import React, { useState } from "react";

const SearchForm = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) onSearch(query.trim());
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full flex gap-3 items-center justify-center"
    >
      {/* Catalog Button */}
      <button
        type="button"
        className="btn btn-primary flex-shrink-0 flex items-center gap-2 px-4 py-2 rounded-full bg-black text-white hover:bg-gray-900 transition-all"
      >
        <i className="fa-solid fa-bars-staggered rotate-180"></i>
        <span className="hidden sm:inline">Каталог</span>
      </button>

      {/* Search Input */}
      <label className="w-full relative block">
        <input
          type="search"
          name="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="w-full py-3 px-7 rounded-full border border-gray-300 outline-none pe-14 focus:ring-2 focus:ring-blue-400"
          placeholder="Поиск по товарам..."
        />
        <button
          type="submit"
          className="absolute top-1/2 right-4 -translate-y-1/2 text-gray-500 hover:text-black"
        >
          <i className="fa fa-magnifying-glass"></i>
        </button>
      </label>
    </form>
  );
};

export default SearchForm;
