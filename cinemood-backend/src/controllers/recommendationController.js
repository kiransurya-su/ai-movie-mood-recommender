const axios = require("axios");
const { getGenresFromMood, getValidMoods } = require("../services/moodService");
const { searchMovies } = require("../services/tmdbService");
const { generateExplanation } = require("../services/explanationService");
const { MIN_RATING, MIN_VOTES, MAX_RESULTS } = require("../config/constants");

const getRecommendations = async (req, res, next) => {
  try {
    const { mood, text } = req.body;

    let detectedMood = mood;
    let confidence = null;

    // 🔥 If no mood but text exists → Call ML Service
    if (!detectedMood && text) {
      try {
        const mlResponse = await axios.post(
          "http://127.0.0.1:9001/predict",
          { text },
          { timeout: 5000 }
        );

        detectedMood = mlResponse.data.emotion;
        confidence = mlResponse.data.confidence;

      } catch (err) {
        return res.status(500).json({
          success: false,
          message: "ML service unavailable"
        });
      }
    }

    if (!detectedMood) {
      return res.status(400).json({
        success: false,
        message: "Provide either mood or text"
      });
    }

    const validMoods = getValidMoods();

    if (!validMoods.includes(detectedMood.toLowerCase())) {
      return res.status(400).json({
        success: false,
        message: `Unsupported mood. Valid moods: ${validMoods.join(", ")}`
      });
    }

    const genreIds = getGenresFromMood(detectedMood);

    const allMovies = await searchMovies(genreIds);

    const filtered = allMovies
      .filter(
        movie =>
          movie.vote_average >= MIN_RATING &&
          movie.vote_count >= MIN_VOTES &&
          movie.poster_path
      )
      .sort(() => 0.5 - Math.random());

    const recommendations = filtered.slice(0, MAX_RESULTS).map(movie => ({
      id: movie.id,
      title: movie.title,
      overview: movie.overview,
      poster: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
      rating: movie.vote_average,
      year: movie.release_date?.split("-")[0],
      explanation: generateExplanation(movie)
    }));

    res.json({
      success: true,
      mood: detectedMood,
      confidence,
      count: recommendations.length,
      recommendations
    });

  } catch (error) {
    next(error);
  }
};

module.exports = { getRecommendations };