import { useState, useEffect } from 'react';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY || '4a3b711b';
const API_URL = `https://www.omdbapi.com/?apikey=${API_KEY}`;

export default function MovieModal({ movieId, onClose }) {
  const [movieDetails, setMovieDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!movieId) return;

    const fetchMovieDetails = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch(`${API_URL}&i=${movieId}&plot=full`);
        
        if (!response.ok) {
          throw new Error('Network error');
        }

        const data = await response.json();
        if (data.Response === 'True') {
          setMovieDetails(data);
        } else {
          setError(data.Error);
        }
      } catch (err) {
        setError('Failed to fetch movie details.');
      } finally {
        setLoading(false);
      }
    };

    fetchMovieDetails();
  }, [movieId]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  // Prevent scroll on body when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, []);

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div 
        className="relative bg-gray-900 border border-gray-700 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 bg-gray-800/80 hover:bg-red-500 text-white rounded-full p-2 transition-colors z-10"
          aria-label="Close modal"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {loading && (
          <div className="flex-1 flex justify-center items-center p-12 min-h-[300px]">
             <div className="w-12 h-12 border-4 border-gray-700 border-t-red-500 rounded-full animate-spin"></div>
          </div>
        )}

        {error && !loading && (
          <div className="flex-1 flex justify-center items-center p-12 min-h-[300px] text-red-400">
            {error}
          </div>
        )}

        {!loading && !error && movieDetails && (
          <>
            <div className="md:w-1/3 bg-gray-800 shrink-0 relative">
              <img 
                src={movieDetails.Poster !== 'N/A' ? movieDetails.Poster : "https://via.placeholder.com/300x450/111827/ef4444?text=No+Poster"} 
                alt={movieDetails.Title} 
                className="w-full h-full object-cover rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none min-h-[300px]"
              />
              <div className="absolute top-4 left-4 bg-gray-900/80 backdrop-blur-sm px-3 py-1 rounded-lg text-sm font-bold text-yellow-400 border border-gray-700 shadow-lg">
                ★ {movieDetails.imdbRating}
              </div>
            </div>
            
            <div className="p-6 md:p-8 flex-1 text-gray-300 flex flex-col">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2 pr-8 leading-tight">
                {movieDetails.Title} <span className="text-gray-500 font-normal">({movieDetails.Year})</span>
              </h2>
              
              <div className="flex flex-wrap gap-2 text-xs md:text-sm mb-6">
                <span className="bg-gray-800 px-3 py-1 rounded-full border border-gray-700">{movieDetails.Rated}</span>
                <span className="bg-gray-800 px-3 py-1 rounded-full border border-gray-700">{movieDetails.Runtime}</span>
                <span className="bg-gray-800 px-3 py-1 rounded-full border border-gray-700">{movieDetails.Genre}</span>
              </div>

              <h3 className="text-lg font-semibold text-white mb-2">Plot Summary</h3>
              <p className="text-sm md:text-base leading-relaxed mb-6 flex-1 text-gray-400">
                {movieDetails.Plot !== 'N/A' ? movieDetails.Plot : 'No plot summary available.'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm mt-auto border-t border-gray-800 pt-6">
                <div>
                  <span className="text-gray-500 block mb-1">Director</span>
                  <span className="font-medium text-gray-200">{movieDetails.Director}</span>
                </div>
                <div>
                  <span className="text-gray-500 block mb-1">Actors</span>
                  <span className="font-medium text-gray-200">{movieDetails.Actors}</span>
                </div>
                <div>
                  <span className="text-gray-500 block mb-1">Language</span>
                  <span className="font-medium text-gray-200">{movieDetails.Language}</span>
                </div>
                <div>
                  <span className="text-gray-500 block mb-1">Box Office</span>
                  <span className="font-medium text-gray-200">{movieDetails.BoxOffice !== 'N/A' ? movieDetails.BoxOffice : '-'}</span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
