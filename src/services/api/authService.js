import apiClient from './apiClient';
import { API_ENDPOINTS, AUTH_CONFIG } from '../../utils/constants';

/**
 * Login to the API and get authentication token
 * @param {string} subject - The subject/username to authenticate with
 * @returns {Promise<{sub: string, token: string, type: string}>}
 */
export async function login(subject = AUTH_CONFIG.DEFAULT_SUBJECT) {
  try {
    const normalizedSubject = subject.replace(/\s+/g, '');
    const response = await apiClient.post(API_ENDPOINTS.AUTH, {
      sub: normalizedSubject,
    });
    
    // Validate response
    if (!response.token || !response.type) {
      throw new Error('Invalid response from authentication server');
    }
    
    return {
      sub: response.sub,
      token: response.token,
      type: response.type,
    };
  } catch (error) {
    console.error('Login error:', error);
    throw error;
  }
}

/**
 * Check if the current session is valid
 * This can be used to verify the token is still working
 * @param {string} token - Auth token
 * @param {string} tokenType - Token type
 * @returns {Promise<boolean>}
 */
export async function verifySession(token, tokenType) {
  try {
    // Try to fetch data to verify the token works
    await apiClient.get(API_ENDPOINTS.DATA, {
      headers: {
        authorization: `${tokenType} ${token}`,
      },
    });
    return true;
  } catch (error) {
    if (error.isUnauthorized && error.isUnauthorized()) {
      return false;
    }
    throw error;
  }
}
