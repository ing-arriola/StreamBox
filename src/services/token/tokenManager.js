import * as SecureStore from 'expo-secure-store';
import { STORAGE_KEYS } from '../../utils/constants';

/**
 * Save authentication token securely
 * @param {string} token - JWT token
 * @param {string} tokenType - Token type (e.g., "Bearer")
 */
export async function saveToken(token, tokenType) {
  try {
    await SecureStore.setItemAsync(STORAGE_KEYS.AUTH_TOKEN, token);
    await SecureStore.setItemAsync(STORAGE_KEYS.TOKEN_TYPE, tokenType);
    
    // Extract and save expiry from JWT
    const expiry = extractExpiryFromToken(token);
    if (expiry) {
      await SecureStore.setItemAsync(STORAGE_KEYS.TOKEN_EXPIRY, expiry.toString());
    }
  } catch (error) {
    console.error('Error saving token:', error);
    throw new Error('Failed to save authentication token');
  }
}

/**
 * Get authentication token from secure storage
 * @returns {Promise<{token: string|null, tokenType: string|null}>}
 */
export async function getToken() {
  try {
    const token = await SecureStore.getItemAsync(STORAGE_KEYS.AUTH_TOKEN);
    const tokenType = await SecureStore.getItemAsync(STORAGE_KEYS.TOKEN_TYPE);
    return { token, tokenType };
  } catch (error) {
    console.error('Error getting token:', error);
    return { token: null, tokenType: null };
  }
}

/**
 * Remove authentication token from secure storage
 */
export async function removeToken() {
  try {
    await SecureStore.deleteItemAsync(STORAGE_KEYS.AUTH_TOKEN);
    await SecureStore.deleteItemAsync(STORAGE_KEYS.TOKEN_TYPE);
    await SecureStore.deleteItemAsync(STORAGE_KEYS.TOKEN_EXPIRY);
  } catch (error) {
    console.error('Error removing token:', error);
  }
}

/**
 * Check if the token has expired
 * @returns {Promise<boolean>}
 */
export async function isTokenExpired() {
  try {
    const expiryString = await SecureStore.getItemAsync(STORAGE_KEYS.TOKEN_EXPIRY);
    if (!expiryString) {
      // If no expiry stored, check the token directly
      const { token } = await getToken();
      if (!token) return true;
      
      const expiry = extractExpiryFromToken(token);
      if (!expiry) return false; // No expiry in token, assume valid
      
      return Date.now() >= expiry;
    }
    
    const expiry = parseInt(expiryString, 10);
    return Date.now() >= expiry;
  } catch (error) {
    console.error('Error checking token expiry:', error);
    return true; // Assume expired on error
  }
}

/**
 * Extract expiry timestamp from JWT token
 * @param {string} token - JWT token
 * @returns {number|null} - Expiry timestamp in milliseconds
 */
function extractExpiryFromToken(token) {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    
    const decoded = decodeBase64(parts[1]);
    if (!decoded) return null;
    const payload = JSON.parse(decoded);
    
    // Check for expireDate field (custom field from this API)
    if (payload.expireDate) {
      return new Date(payload.expireDate).getTime();
    }
    
    // Check for standard exp field (seconds since epoch)
    if (payload.exp) {
      return payload.exp * 1000;
    }
    
    return null;
  } catch (error) {
    console.error('Error extracting expiry from token:', error);
    return null;
  }
}

/**
 * Decode base64 (URL-safe) string without external dependencies
 * @param {string} input - Base64 URL-safe string
 * @returns {string|null}
 */
function decodeBase64(input) {
  try {
    let str = input.replace(/-/g, '+').replace(/_/g, '/');
    while (str.length % 4) {
      str += '=';
    }
    if (typeof atob === 'function') {
      return atob(str);
    }
    // Fallback for environments without atob
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=';
    let output = '';
    let buffer = 0;
    let bc = 0;
    for (let i = 0; i < str.length; i += 1) {
      const char = str.charAt(i);
      const charIndex = chars.indexOf(char);
      if (charIndex === -1) continue;
      buffer = bc % 4 ? buffer * 64 + charIndex : charIndex;
      if (bc++ % 4) {
        output += String.fromCharCode(255 & (buffer >> ((-2 * bc) & 6)));
      }
    }
    return output;
  } catch (error) {
    console.error('Error decoding base64:', error);
    return null;
  }
}

/**
 * Get the authorization header value
 * @returns {Promise<string|null>}
 */
export async function getAuthHeader() {
  const { token, tokenType } = await getToken();
  if (!token || !tokenType) return null;
  return `${tokenType} ${token}`;
}
