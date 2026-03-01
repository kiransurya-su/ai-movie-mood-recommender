import { useState, useEffect } from 'react'
import MoodSelector from './components/MoodSelector'
import MovieGrid from './components/MovieGrid'
import Loader from './components/Loader'
import ErrorMessage from './components/ErrorMessage'
import { fetchRecommendations } from './services/api'
import './App.css'

function App() {
  const [mood, setMood] = useState(null)
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [aiMode, setAiMode] = useState(false)
  const [confidenceScore, setConfidenceScore] = useState(null)

  // Map emotions to gradient presets
  const updateBackground = (selectedMood) => {
    const root = document.documentElement;
    let bgColor = '#07070a'; // Default
    let gradient = 'radial-gradient(circle at top right, rgba(40, 40, 60, 0.4), transparent 50%), radial-gradient(circle at bottom left, rgba(20, 20, 30, 0.4), transparent 50%)';

    switch (selectedMood) {
      case 'love':
        gradient = 'radial-gradient(circle at top right, rgba(229, 9, 20, 0.2), transparent 60%), radial-gradient(circle at bottom left, rgba(150, 0, 30, 0.15), transparent 60%)';
        break;
      case 'fear':
        bgColor = '#000000';
        gradient = 'radial-gradient(circle at top right, rgba(10, 10, 20, 0.6), transparent 50%), radial-gradient(circle at bottom left, rgba(30, 0, 0, 0.3), transparent 50%)';
        break;
      case 'sadness':
      case 'lonely':
        bgColor = '#020617';
        gradient = 'radial-gradient(circle at top right, rgba(14, 165, 233, 0.1), transparent 60%), radial-gradient(circle at bottom left, rgba(30, 58, 138, 0.15), transparent 60%)';
        break;
      case 'happy':
      case 'joy':
        gradient = 'radial-gradient(circle at top right, rgba(250, 204, 21, 0.15), transparent 60%), radial-gradient(circle at bottom left, rgba(249, 115, 22, 0.1), transparent 60%)';
        break;
      case 'motivated':
      case 'action':
        gradient = 'radial-gradient(circle at top right, rgba(239, 68, 68, 0.15), transparent 60%), radial-gradient(circle at bottom left, rgba(245, 158, 11, 0.1), transparent 60%)';
        break;
      case 'nostalgic':
        gradient = 'radial-gradient(circle at top right, rgba(217, 119, 6, 0.15), transparent 60%), radial-gradient(circle at bottom left, rgba(231, 229, 228, 0.1), transparent 60%)';
        break;
      case 'anger':
        bgColor = '#1a0000';
        gradient = 'radial-gradient(circle at top right, rgba(220, 38, 38, 0.25), transparent 50%), radial-gradient(circle at bottom left, rgba(153, 27, 27, 0.2), transparent 50%)';
        break;
      case 'surprise':
        gradient = 'radial-gradient(circle at top right, rgba(168, 85, 247, 0.15), transparent 60%), radial-gradient(circle at bottom left, rgba(236, 72, 153, 0.15), transparent 60%)';
        break;
      case 'disgust':
        bgColor = '#021200';
        gradient = 'radial-gradient(circle at top right, rgba(101, 163, 13, 0.15), transparent 50%), radial-gradient(circle at bottom left, rgba(77, 124, 15, 0.1), transparent 50%)';
        break;
      default:
        break;
    }

    root.style.setProperty('--bg-darker', bgColor);
    root.style.setProperty('--mood-gradient', gradient);
  };

  const handleSelectMood = async (selectedMood) => {
    setMood(selectedMood);
    setLoading(true);
    setError(null);
    setMovies([]);
    setAiMode(false);
    setConfidenceScore(null);

    updateBackground(selectedMood);

    try {
      const data = await fetchRecommendations({ mood: selectedMood });
      if (data.success && data.recommendations) {
        setMovies(data.recommendations);
      } else {
        throw new Error(data.message || 'Failed to fetch recommendations.');
      }
    } catch (err) {
      setError(err.message || 'An unexpected error occurred while communicating with the engine.');
    } finally {
      setLoading(false);
    }
  };

  const handleTextSubmit = async (text) => {
    setLoading(true);
    setError(null);
    setMovies([]);
    setAiMode(true);
    setMood(null);
    setConfidenceScore(null);

    try {
      const data = await fetchRecommendations({ text });
      if (data.success && data.recommendations) {
        setMovies(data.recommendations);
        setMood(data.mood);
        setConfidenceScore(data.confidence);
        updateBackground(data.mood);
      } else {
        throw new Error(data.message || 'Failed to fetch recommendations.');
      }
    } catch (err) {
      setError(err.message || 'An unexpected error occurred while communicating with the engine.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>CineMood</h1>
        <p>Curated cinematic experiences based on your emotional state.</p>
      </header>

      <main className="app-main">
        <MoodSelector
          currentMood={mood}
          onSelectMood={handleSelectMood}
          onTextSubmit={handleTextSubmit}
          isLoading={loading}
          aiMode={aiMode}
        />

        {loading && <Loader />}

        {error && <ErrorMessage message={error} onRetry={() => handleSelectMood(mood || 'happy')} />}

        {!loading && !error && movies.length > 0 && (
          <MovieGrid
            movies={movies}
            currentMood={mood}
            aiMode={aiMode}
            confidenceScore={confidenceScore}
          />
        )}
      </main>
    </div>
  )
}

export default App
