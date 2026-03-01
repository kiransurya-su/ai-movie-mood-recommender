import React from 'react';
import './MovieCard.css';

export default function MovieCard({ movie, index }) {
    const { title, year, rating, overview, poster, explanation } = movie;

    return (
        <div
            className="movie-card"
            style={{ animationDelay: `${index * 0.15}s` }}
        >
            <div className="movie-poster-container">
                {poster ? (
                    <img src={poster} alt={`${title} poster`} className="movie-poster" loading="lazy" />
                ) : (
                    <div className="movie-poster-placeholder">
                        <span>No Poster Found</span>
                    </div>
                )}
                <div className="movie-rating">
                    ★ {rating ? parseFloat(rating).toFixed(1) : 'NR'}
                </div>
            </div>

            <div className="movie-info">
                <h3 className="movie-title">{title}</h3>
                <p className="movie-year">{year || 'Unknown Year'}</p>

                {explanation && (
                    <div className="movie-explanation">
                        <span className="explanation-label">Why it works:</span>
                        <p>{explanation}</p>
                    </div>
                )}
            </div>

            <div className="movie-hover-details">
                <h4>Overview</h4>
                <p>{overview}</p>
            </div>
        </div>
    );
}
