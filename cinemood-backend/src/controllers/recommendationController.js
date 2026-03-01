const { getGenresFromMood, getValidMoods } = require("../services/moodService");
const { searchMovies } = require("../services/tmdbService");
const { generateExplanation } = require("../services/explanationService");
const { MIN_RATING, MIN_VOTES, MAX_RESULTS } = require("../config/constants");

const getRecommendations = async (req, res, next) => {
  try {
      const { mood } = req.body;
      console.log("Incoming mood:", mood);

    if (!mood || typeof mood !== "string") {
      return res.status(400).json({ error: "Valid mood is required" });
    }

    const validMoods = getValidMoods();

    if (!validMoods.includes(mood.toLowerCase())) {
      return res.status(400).json({
        success: false,
        message: `Unsupported mood. Valid moods: ${validMoods.join(", ")}`
      });
    }

    const genreIds = getGenresFromMood(mood);

    const allMovies = await searchMovies(genreIds);

    const filtered = allMovies
      .filter(
        movie =>
          movie.vote_average >= MIN_RATING &&
          movie.vote_count >= MIN_VOTES &&
          movie.poster_path
      )
      .sort(() => 0.5 - Math.random());  // Shuffle for variety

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
      mood,
      count: recommendations.length,
      recommendations
    });

  } catch (error) {
    next(error);
  }
};

module.exports = { getRecommendations };