import apiClient from './apiClient';
import { API_ENDPOINTS } from '../../utils/constants';

/**
 * Fetch carousels data from the API
 * @param {string} token - Authentication token
 * @param {string} tokenType - Token type (e.g., "Bearer")
 * @returns {Promise<Array>} Array of carousel objects
 */
export async function fetchCarousels(token, tokenType) {
  try {
    const response = await apiClient.get(API_ENDPOINTS.DATA, {
      headers: {
        authorization: `${tokenType} ${token}`,
      },
    });
    
    // Validate response is an array
    if (!Array.isArray(response)) {
      throw new Error('Invalid response format from server');
    }
    
    return response;
  } catch (error) {
    console.error('Fetch carousels error:', error);
    throw error;
  }
}

/**
 * Get carousels filtered by type
 * @param {string} token - Authentication token
 * @param {string} tokenType - Token type
 * @param {string} type - Carousel type ('thumb' or 'poster')
 * @returns {Promise<Array>}
 */
export async function fetchCarouselsByType(token, tokenType, type) {
  const carousels = await fetchCarousels(token, tokenType);
  return carousels.filter((carousel) => carousel.type === type);
}
