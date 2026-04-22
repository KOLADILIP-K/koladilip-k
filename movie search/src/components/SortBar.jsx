export default function SortBar({ sortOption, setSortOption }) {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-center bg-gray-800/50 p-4 rounded-xl border border-gray-800 backdrop-blur-sm">
      <div className="text-gray-400 mb-2 sm:mb-0 text-sm">
        Discover top picks
      </div>
      <div className="flex items-center gap-3">
        <label htmlFor="sort" className="text-gray-300 text-sm font-medium">Sort By:</label>
        <select
          id="sort"
          value={sortOption}
          onChange={(e) => setSortOption(e.target.value)}
          className="bg-gray-900 border border-gray-700 text-white text-sm rounded-lg focus:ring-red-500 focus:border-red-500 block p-2 outline-none cursor-pointer hover:border-gray-500 transition"
        >
          <option value="none">Default</option>
          <option value="year-desc">Year (Newest)</option>
          <option value="year-asc">Year (Oldest)</option>
          <option value="title-asc">Title (A-Z)</option>
          <option value="title-desc">Title (Z-A)</option>
        </select>
      </div>
    </div>
  )
}
