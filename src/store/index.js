import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import carouselsReducer from './slices/carouselsSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    carousels: carouselsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types for serializable check
        ignoredActions: ['auth/login/fulfilled', 'auth/checkAuth/fulfilled'],
      },
    }),
});

export default store;
