const API_URL = '/api/recommend';

/**
 * Fetches movie recommendations based on a given mood or text input.
 * @param {Object} payload - The request payload, e.g., { mood: 'love' } or { text: 'I feel sad' }
 * @returns {Promise<Object>} The structured API response from the backend.
 */
export async function fetchRecommendations(payload) {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload),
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
