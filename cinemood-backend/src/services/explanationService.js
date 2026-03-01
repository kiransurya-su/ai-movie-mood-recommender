const genreEmotionMap = {
  35: "joy",
  10749: "love",
  18: "sadness",
  28: "anger",
  12: "motivated",
  36: "motivated",
  10751: "nostalgic",
  27: "fear",
  53: "fear",
  80: "anger",
  9648: "lonely",
  878: "surprise"
};

const emotionDescriptions = {
  joy: [
    "uplifting emotional arcs",
    "joyful character moments"
  ],
  love: [
    "heartfelt romantic storytelling",
    "emotional connection and intimacy"
  ],
  sadness: [
    "deep emotional introspection",
    "melancholic storytelling depth"
  ],
  lonely: [
    "quiet emotional solitude",
    "subtle themes of isolation",
    "introspective character study"
  ],
  fear: [
    "suspense-driven tension",
    "psychological intensity"
  ],
  anger: [
    "raw emotional conflict",
    "high-impact dramatic intensity"
  ],
  motivated: [
    "powerful ambition and drive",
    "inspiring determination"
  ],
  nostalgic: [
    "timeless emotional warmth",
    "classic storytelling depth"
  ],
  surprise: [
    "unexpected narrative twists",
    "mind-bending storytelling layers"
  ]
};

const detectEmotionFromGenres = (genres) => {
  const score = {};

  for (const genre of genres) {
    const emotion = genreEmotionMap[genre];
    if (emotion) {
      score[emotion] = (score[emotion] || 0) + 1;
    }
  }

  if (!Object.keys(score).length) return "joy";

  return Object.keys(score).reduce((a, b) =>
    score[a] > score[b] ? a : b
  );
};

const generateExplanation = (movie) => {
  const detectedEmotion = detectEmotionFromGenres(movie.genre_ids);

  const themes =
    emotionDescriptions[detectedEmotion] ||
    ["meaningful emotional storytelling"];

  const randomTheme =
    themes[Math.floor(Math.random() * themes.length)];

  let intensity;

  if (movie.vote_average >= 8) {
    intensity = "exceptional";
  } else if (movie.vote_average >= 7) {
    intensity = "strong";
  } else {
    intensity = "notable";
  }

  const article = intensity[0].match(/[aeiou]/i) ? "an" : "a";

  return `${movie.title} delivers ${article} ${intensity} emotional experience shaped by its ${randomTheme}.`;
};

module.exports = { generateExplanation };