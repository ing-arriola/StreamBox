import { ApiError } from '../services/api/apiClient';

/**
 * Handle errors and return user-friendly messages
 * @param {Error} error - Error object
 * @returns {string} User-friendly error message
 */
export function getErrorMessage(error) {
  if (error instanceof ApiError) {
    if (error.isUnauthorized()) {
      return 'Your session has expired. Please log in again.';
    }
    if (error.isForbidden()) {
      return 'You do not have permission to access this resource.';
    }
    if (error.isNotFound()) {
      return 'The requested resource was not found.';
    }
    if (error.isServerError()) {
      return 'Server error. Please try again later.';
    }
    if (error.status === 0) {
      return 'Network error. Please check your internet connection.';
    }
    return error.message || 'An unexpected error occurred.';
  }

  if (error.message) {
    return error.message;
  }

  return 'An unexpected error occurred. Please try again.';
}

/**
 * Check if error is a network error
 * @param {Error} error - Error object
 * @returns {boolean}
 */
export function isNetworkError(error) {
  return error instanceof ApiError && error.status === 0;
}

/**
 * Check if error is an authentication error
 * @param {Error} error - Error object
 * @returns {boolean}
 */
export function isAuthError(error) {
  return error instanceof ApiError && (error.isUnauthorized() || error.isForbidden());
}

/**
 * Log error with context
 * @param {string} context - Context where error occurred
 * @param {Error} error - Error object
 */
export function logError(context, error) {
  console.error(`[${context}]`, {
    message: error.message,
    name: error.name,
    stack: error.stack,
    ...(error instanceof ApiError && {
      status: error.status,
      data: error.data,
    }),
  });
}
