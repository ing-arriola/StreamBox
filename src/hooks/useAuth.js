import { useCallback, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  loginUser,
  logoutUser,
  checkAuth,
  clearError,
  selectIsAuthenticated,
  selectAuthLoading,
  selectAuthError,
  selectAuthToken,
  selectTokenType,
} from '../store/slices/authSlice';
import { clearCarousels } from '../store/slices/carouselsSlice';
import { AUTH_CONFIG } from '../utils/constants';

/**
 * Custom hook for authentication functionality
 * Manages login, logout, and auth state
 */
export function useAuth() {
  const dispatch = useAppDispatch();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const isLoading = useAppSelector(selectAuthLoading);
  const error = useAppSelector(selectAuthError);
  const token = useAppSelector(selectAuthToken);
  const tokenType = useAppSelector(selectTokenType);

  /**
   * Login with optional subject (defaults to ToolboxMobileTest)
   */
  const login = useCallback(
    async (subject = AUTH_CONFIG.DEFAULT_SUBJECT) => {
      try {
        const result = await dispatch(loginUser(subject)).unwrap();
        return result;
      } catch (err) {
        throw err;
      }
    },
    [dispatch]
  );

  /**
   * Logout and clear all auth data
   */
  const logout = useCallback(async () => {
    await dispatch(logoutUser());
    dispatch(clearCarousels());
  }, [dispatch]);

  /**
   * Check if user is authenticated (on app start)
   */
  const verifyAuth = useCallback(async () => {
    const result = await dispatch(checkAuth()).unwrap();
    return result.isValid;
  }, [dispatch]);

  /**
   * Clear any auth errors
   */
  const clearAuthError = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);

  return {
    // State
    isAuthenticated,
    isLoading,
    error,
    token,
    tokenType,
    
    // Actions
    login,
    logout,
    verifyAuth,
    clearAuthError,
  };
}

export default useAuth;
