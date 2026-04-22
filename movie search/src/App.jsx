import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import SortBar from './components/SortBar';
import MovieList from './components/MovieList';
import Loader from './components/Loader';
import { default as MovieModal } from './components/MovieModal';

const API_KEY = import.meta.env.VITE_OMDB_API_KEY || '4a3b711b'; // Using demo key as requested
const API_URL = `https://www.omdbapi.com/?apikey=${API_KEY}`;

export default function App() {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [sortOption, setSortOption] = useState('none');
  const [selectedMovieId, setSelectedMovieId] = useState(null);

  // Fetch movies from OMDb API
  const searchMovies = async (title) => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`${API_URL}&s=${encodeURIComponent(title)}`);
      
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();

      if (data.Response === 'True') {
        setMovies(data.Search);
      } else {
        setMovies([]);
        if (data.Error !== 'Incorrect IMDb ID.') {
          // Display error only if it's not the initial empty query error
          setError(data.Error);
        }
      }
    } catch (err) {
      setError('Failed to fetch movies. Please try again later.');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  // Initial load - display some default Indian movies
  useEffect(() => {
    searchMovies('Bollywood');
  }, []);

  const handleSearch = (term) => {
    if (term.trim()) {
      searchMovies(term);
    }
  };

  // Sorting Logic
  const getSortedMovies = () => {
    if (!movies || movies.length === 0) return [];
    
    const sorted = [...movies];
    
    switch (sortOption) {
      case 'year-desc':
        return sorted.sort((a, b) => parseInt(b.Year) - parseInt(a.Year));
      case 'year-asc':
        return sorted.sort((a, b) => parseInt(a.Year) - parseInt(b.Year));
      case 'title-asc':
        return sorted.sort((a, b) => a.Title.localeCompare(b.Title));
      case 'title-desc':
        return sorted.sort((a, b) => b.Title.localeCompare(a.Title));
      default:
        return sorted; // 'none'
    }
  };

  const displayedMovies = getSortedMovies();

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      <Navbar 
        searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm} 
        handleSearch={handleSearch} 
      />

      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-white mb-6">
            {searchTerm && !loading && !error && movies.length > 0
              ? `Search Results for "${searchTerm}"` 
              : 'Popular Movies & Series'}
          </h1>
          
          <SortBar sortOption={sortOption} setSortOption={setSortOption} />
        </div>

        {error && (
          <div className="bg-red-500/10 border border-red-500 text-red-500 px-4 py-3 rounded-lg mb-6">
            {error}
          </div>
        )}

        {loading ? (
          <Loader />
        ) : (
          <MovieList movies={displayedMovies} onMovieClick={setSelectedMovieId} />
        )}

      </main>

      <footer className="bg-gray-900 border-t border-gray-800 text-center py-6 text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} StreamSearch India. All rights reserved.</p>
        <p className="mt-1">Powered by OMDb API</p>
      </footer>

      {selectedMovieId && (
        <MovieModal 
          movieId={selectedMovieId} 
          onClose={() => setSelectedMovieId(null)} 
        />
      )}
    </div>
  );
}
