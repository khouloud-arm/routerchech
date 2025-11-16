import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './MovieDetail.css';

const MovieDetail = ({ movies = [] }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const movieId = Number(id);
  const movie = movies.find(m => m.id === movieId) || movies.find(m => String(m.id) === id);

  if (!movie) return (
    <div className="movie-detail container-wide">
      <p>Movie not found.</p>
      <button onClick={() => navigate(-1)}>Back</button>
    </div>
  );

  return (
    <div className="movie-detail container-wide">
      <button className="btn-back" onClick={() => navigate(-1)}>← Back</button>
      <div className="detail-grid">
        <div className="poster">
          <img src={movie.posterUrl} alt={movie.title} />
        </div>
        <div className="info">
          <h2>{movie.title}</h2>
          <p className="rate">Rating: {movie.rate || 'N/A'}</p>
          <p className="desc">{movie.description}</p>
          {movie.trailer && (
            <div className="trailer">
              <h4>Trailer</h4>
              <div className="embed">
                <iframe
                  width="100%"
                  height="315"
                  src={movie.trailer}
                  title={`${movie.title} trailer`}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MovieDetail;
