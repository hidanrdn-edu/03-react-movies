import { useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';

import type { Movie } from '../../types/movie';
import { fetchMovies } from '../../services/movieService';

import SearchBar from '../SearchBar/SearchBar';
import Loader from '../Loader/Loader';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
import MovieGrid from '../MovieGrid/MovieGrid';
import MovieModal from '../MovieModal/MovieModal';

function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const handleSubmit = async (formData: FormData) => {
    const query = formData.get('query') as string;

    setMovies([]);
    setLoading(true);
    setError(false);

    try {
      const res = await fetchMovies(query);
      if (res.length === 0) {
        toast.error('No movies found for your request.');
      }
      setMovies(res);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectMovie = (movie: Movie) => {
    setSelectedMovie(movie);
  };

  const closeModal = () => setSelectedMovie(null);

  return (
    <>
      <SearchBar onSubmit={handleSubmit} />

      <Toaster position="top-center" reverseOrder={false} />

      {loading && <Loader />}
      {error && <ErrorMessage />}

      {movies.length > 0 && <MovieGrid onSelect={handleSelectMovie} movies={movies} />}

      {selectedMovie && <MovieModal movie={selectedMovie} onClose={closeModal} />}
    </>
  );
}

export default App;
