import React from 'react';
import MovieCard from './MovieCard';
import './MovieGrid.css';

export default function MovieGrid({ movies, currentMood, aiMode, confidenceScore }) {
    if (!movies || movies.length === 0) return null;

    return (
        <div className="movie-grid-container">
            <div className="movie-grid-header">
                {aiMode && currentMood ? (
                    <>
                        <h2 className="movie-grid-title ai-detected">
                            AI Detected: {currentMood.charAt(0).toUpperCase() + currentMood.slice(1)}
                        </h2>
                        {confidenceScore && (
                            <span className="confidence-badge">
                                {(confidenceScore * 100).toFixed(0)}% Match
                            </span>
                        )}
                    </>
                ) : (
                    <h2 className="movie-grid-title">
                        {currentMood
                            ? `Curated films for when you're feeling ${currentMood.charAt(0).toUpperCase() + currentMood.slice(1)}`
                            : 'Your Recommendations'}
                    </h2>
                )}
            </div>
            <div className="movie-grid">
                {movies.map((movie, index) => (
                    <MovieCard key={movie.id || index} movie={movie} index={index} />
                ))}
            </div>
        </div>
    );
}
