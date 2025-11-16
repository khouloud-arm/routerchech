import {useState} from 'react';
import './App.css';
import { moviesData } from './moviesData';
import MovieList from './components/MovieList/MovieList';
import AddMovie from './components/addMovie/AddMovie';
import FilterByTitle from './components/FilterBy/FilterByTitle';
import { Routes, Route } from 'react-router-dom';
import MovieDetail from './components/MovieDetail/MovieDetail';

function App() {
  const [movies, setMovies] = useState(moviesData);
  const [searchTitle, setSearchTitle] = useState('');
  const [minRating, setMinRating] = useState(0);
  const movieAdd = (newMovie) => {
    setMovies([...movies, newMovie]);
  }
  return (
    <div className="App">
      <h1>Movie App</h1>
      <Routes>
        <Route path="/" element={
          <>
            <FilterByTitle 
              searchTitle={searchTitle} 
              setSearchTitle={setSearchTitle}
              minRating={minRating}
              setMinRating={setMinRating}
            />
            <AddMovie movieAdd={movieAdd} />
            <MovieList movies={movies} searchTitle={searchTitle} minRating={minRating} />
          </>
        } />
        <Route path="/movie/:id" element={<MovieDetail movies={movies} />} />
      </Routes>
    </div>
  );
}

export default App;
