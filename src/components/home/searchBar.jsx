const SearchBar = ({ bookItem }) => {
  return (
    <div className="relative">
      <span
        className={`
                    absolute right-0 top-1/2 -translate-y-1/2
                    flex items-center justify-center gap-2 bg-pink-600 h-8 rounded-full
                    transition-[width] duration-500
                    ${bookItem ? "w-[120px]" : "w-8"}
                    `}
      >
        <input
          className="bg-pink-600 text-white text-[12px] ml-4 placeholder-white outline-none w-full"
          placeholder="Search..."
        />
        <i className="fas fa-light fa-magnifying-glass text-sm pr-6 text-white"></i>
      </span>
    </div>
  );
};

export default SearchBar;
