const axios = require("axios");

const TMDB_BASE_URL = "https://api.tmdb.org/3";

const searchMovies = async (genreIds) => {
  const response = await axios.get(
    `${TMDB_BASE_URL}/discover/movie`,
    {
      params: {
        api_key: process.env.TMDB_API_KEY,
        sort_by: "vote_average.desc",   // 🔥 Better emotional quality
        "vote_average.gte": 6,
        "vote_count.gte": 300,
        with_genres: genreIds.join(","),
        include_adult: false,
        page: Math.floor(Math.random() * 3) + 1
      },
      timeout: 10000
    }
  );

  return response.data.results;
};

module.exports = { searchMovies };