import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchCarousels as fetchCarouselsApi } from '../../services/api/dataService';
import { transformPlaceholderUrls } from '../../utils/imageUtils';

// Initial state
const initialState = {
  carousels: [],
  isLoading: false,
  error: null,
  lastFetched: null,
};

// Async thunk for fetching carousels
export const fetchCarousels = createAsyncThunk(
  'carousels/fetchCarousels',
  async ({ token, tokenType }, { rejectWithValue }) => {
    try {
      const data = await fetchCarouselsApi(token, tokenType);
      console.log('DATATOTA',JSON.stringify(data));
      // Transform placeholder URLs to beautiful placeimg.dev gradient images
      const transformedData = transformPlaceholderUrls(data);
      return transformedData;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch carousels');
    }
  }
);

const carouselsSlice = createSlice({
  name: 'carousels',
  initialState,
  reducers: {
    clearCarousels: (state) => {
      state.carousels = [];
      state.error = null;
      state.lastFetched = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCarousels.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchCarousels.fulfilled, (state, action) => {
        state.isLoading = false;
        state.carousels = action.payload;
        state.lastFetched = Date.now();
        state.error = null;
      })
      .addCase(fetchCarousels.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { clearCarousels, clearError } = carouselsSlice.actions;

// Selectors
export const selectCarousels = (state) => state.carousels.carousels;
export const selectCarouselsLoading = (state) => state.carousels.isLoading;
export const selectCarouselsError = (state) => state.carousels.error;
export const selectLastFetched = (state) => state.carousels.lastFetched;

// Helper selector to get carousel by type
export const selectCarouselsByType = (type) => (state) => 
  state.carousels.carousels.filter((carousel) => carousel.type === type);

// Helper selector to get carousel by title
export const selectCarouselByTitle = (title) => (state) =>
  state.carousels.carousels.find((carousel) => carousel.title === title);

export default carouselsSlice.reducer;
