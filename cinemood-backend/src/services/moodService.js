const moodMap = {
  happy: { primary: [35], secondary: [10749] },
  lonely: { 
    primary: [18, 10749],        // Drama + Romance
    secondary: [9648]            // Mystery (introspective tone)
  },
  motivated: { primary: [28, 12], secondary: [36] },
  nostalgic: { primary: [10751], secondary: [18] },
  action: { primary: [28], secondary: [12] },

  joy: { primary: [35, 10751], secondary: [] },
  sadness: { primary: [18], secondary: [] },
  fear: { primary: [27, 53], secondary: [] },
  anger: { primary: [28, 80], secondary: [] },
  surprise: { primary: [9648, 878], secondary: [] },
  disgust: { primary: [27], secondary: [] },
  love: { primary: [10749], secondary: [18] }
};

const getGenresFromMood = (mood) => {
  const selected = moodMap[mood?.toLowerCase()];
  if (!selected) return null;

  return [...selected.primary, ...selected.secondary];
};

const getValidMoods = () => Object.keys(moodMap);

module.exports = { getGenresFromMood, getValidMoods };