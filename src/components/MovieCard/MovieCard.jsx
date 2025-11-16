import React from 'react';
import { Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import './MovieCard.css';

const MovieCard = ({ movie }) => {
  const { title, description, posterUrl, rate } = movie || {};
  const placeholder = 'https://via.placeholder.com/300x450?text=No+Image';

  return (
    <article className="movie-card" aria-labelledby={`title-${title}`}>
      <Link to={`/movie/${movie.id}`} className="card-link">
        <div className="card-media">
        <img
          src={posterUrl || placeholder}
          alt={title}
          onError={(e) => { e.currentTarget.src = placeholder; }}
        />
        <div className="media-overlay">
          <div className="card-rating-stars" aria-hidden="true">
            {[1,2,3,4,5].map((i) => (
              <span key={i} className={`card-star ${rate >= i ? 'filled' : ''}`}>★</span>
            ))}
          </div>
        </div>
        </div>

        <div className="card-body">
          <h3 id={`title-${title}`} className="card-title">{title}</h3>
          <p className="card-desc">{description}</p>
        </div>
      </Link>

      <div className="card-actions">
        <a href={movie.trailer || '#'} target="_blank" rel="noreferrer" className="btn-primary-solid btn-link">Watch</a>
      </div>
    </article>
  );
};

export default MovieCard;