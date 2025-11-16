import MovieCard from '../MovieCard/MovieCard';
import './movieList.css';

const MovieList = ({ movies, searchTitle, minRating = 0 }) => {
  return (
    <div className='movie-list'>
      {movies
        .filter((movie) => movie.title.toLowerCase().includes((searchTitle || '').toLowerCase()))
        .filter((movie) => (minRating ? (Number(movie.rate || movie.rating || 0) >= minRating) : true))
        .map((movie) => (
          <MovieCard key={movie.id || movie.title} movie={movie} />
        ))}
    </div>
  )
}

export default MovieList