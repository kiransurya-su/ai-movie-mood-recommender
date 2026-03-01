const API_URL = '/api/recommend';

/**
 * Fetches movie recommendations based on a given mood.
 * @param {string} mood - The selected emotion (e.g. 'love', 'fear')
 * @returns {Promise<Object>} The structured API response from the backend.
 */
export async function fetchRecommendations(mood) {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ mood }),
        });

        if (!response.ok) {
            throw new Error(`Error fetching recommendations: ${response.statusText}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}
