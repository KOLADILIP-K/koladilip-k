export default function MovieCard({ movie, onClick }) {
  const fallbackPoster = "https://via.placeholder.com/300x450/111827/ef4444?text=No+Poster";

  return (
    <div 
      className="group relative bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-red-500/10 hover:scale-105 transition-all duration-300 cursor-pointer flex flex-col h-full border border-gray-700 hover:border-gray-500"
      onClick={onClick}
    >
      <div className="aspect-[2/3] overflow-hidden bg-gray-900 w-full relative">
        <img
          src={movie.Poster !== "N/A" ? movie.Poster : fallbackPoster}
          alt={movie.Title}
          className="w-full h-full object-cover group-hover:opacity-80 transition-opacity duration-300"
          loading="lazy"
        />
        <div className="absolute top-2 right-2 bg-gray-900/80 backdrop-blur-sm px-2 py-1 rounded text-xs font-bold text-yellow-400 border border-gray-700">
          {movie.Type || 'Movie'}
        </div>
      </div>
      <div className="p-4 flex flex-col flex-grow justify-between">
        <h3 className="font-bold text-white text-sm md:text-base line-clamp-2 leading-tight group-hover:text-red-400 transition-colors">
          {movie.Title}
        </h3>
        <p className="text-gray-400 text-xs md:text-sm mt-2 font-medium flex items-center gap-1">
          <svg className="w-3 h-3 md:w-4 md:h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          {movie.Year}
        </p>
      </div>
    </div>
  )
}
