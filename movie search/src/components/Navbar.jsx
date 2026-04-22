export default function Navbar({ searchTerm, setSearchTerm, handleSearch }) {
  const onSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      handleSearch(searchTerm);
    }
  };

  return (
    <nav className="bg-gray-900/90 backdrop-blur-md sticky top-0 z-50 px-6 py-4 shadow-md border-b border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
      <div className="text-3xl font-bold text-red-500 tracking-wider uppercase cursor-pointer">
        StreamSearch
      </div>
      <form onSubmit={onSubmit} className="w-full md:w-1/2 max-w-lg relative">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search for Bollywood, Tollywood..."
          className="w-full bg-gray-800 text-white border border-gray-700 rounded-full py-2 px-6 pr-12 focus:outline-none focus:border-red-500 focus:ring-1 focus:ring-red-500 transition shadow-inner"
        />
        <button
          type="submit"
          className="absolute right-2 top-1/2 -translate-y-1/2 bg-red-600 hover:bg-red-500 text-white rounded-full p-2 transition"
          aria-label="Search"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
      </form>
    </nav>
  );
}
