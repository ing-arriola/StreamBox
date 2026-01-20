import { useCallback, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import {
  fetchCarousels,
  clearCarousels,
  clearError,
  selectCarousels,
  selectCarouselsLoading,
  selectCarouselsError,
  selectLastFetched,
} from '../store/slices/carouselsSlice';
import {
  selectAuthToken,
  selectTokenType,
  selectIsAuthenticated,
  logoutUser,
} from '../store/slices/authSlice';
import { CAROUSEL_TYPES } from '../utils/constants';
import { isAuthError } from '../utils/errorHandler';

/**
 * Custom hook for carousel data management
 * Handles fetching, filtering, and state management
 */
export function useCarousels() {
  const dispatch = useAppDispatch();
  const carousels = useAppSelector(selectCarousels);
  const isLoading = useAppSelector(selectCarouselsLoading);
  const error = useAppSelector(selectCarouselsError);
  const lastFetched = useAppSelector(selectLastFetched);
  const token = useAppSelector(selectAuthToken);
  const tokenType = useAppSelector(selectTokenType);
  const isAuthenticated = useAppSelector(selectIsAuthenticated);

  /**
   * Fetch carousels from API
   */
  const loadCarousels = useCallback(async () => {
    if (!token || !tokenType) {
      console.warn('Cannot fetch carousels: No authentication token');
      return;
    }

    try {
      await dispatch(fetchCarousels({ token, tokenType })).unwrap();
    } catch (err) {
      if (isAuthError(err)) {
        await dispatch(logoutUser());
      }
      console.error('Failed to load carousels:', err);
      throw err;
    }
  }, [dispatch, token, tokenType, logoutUser]);

  /**
   * Refresh carousels data
   */
  const refreshCarousels = useCallback(async () => {
    await loadCarousels();
  }, [loadCarousels]);

  /**
   * Clear carousels data
   */
  const clearCarouselsData = useCallback(() => {
    dispatch(clearCarousels());
  }, [dispatch]);

  /**
   * Clear error state
   */
  const clearCarouselsError = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);

  /**
   * Get carousels filtered by type
   */
  const getCarouselsByType = useCallback(
    (type) => {
      return carousels.filter((carousel) => carousel.type === type);
    },
    [carousels]
  );

  /**
   * Get thumb carousels
   */
  const thumbCarousels = carousels.filter(
    (carousel) => carousel.type === CAROUSEL_TYPES.THUMB
  );

  /**
   * Get poster carousels
   */
  const posterCarousels = carousels.filter(
    (carousel) => carousel.type === CAROUSEL_TYPES.POSTER
  );

  /**
   * Auto-fetch carousels when authenticated and no data
   */
  useEffect(() => {
    if (isAuthenticated && token && carousels.length === 0 && !isLoading && !error) {
      loadCarousels();
    }
  }, [isAuthenticated, token, carousels.length, isLoading, error, loadCarousels]);

  return {
    // State
    carousels,
    thumbCarousels,
    posterCarousels,
    isLoading,
    error,
    lastFetched,
    hasData: carousels.length > 0,

    // Actions
    loadCarousels,
    refreshCarousels,
    clearCarouselsData,
    clearCarouselsError,
    getCarouselsByType,
  };
}

export default useCarousels;
