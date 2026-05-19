import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { portfolioService } from './portfolioService.js';

export const fetchProfile = createAsyncThunk('portfolio/profile', async (_, { rejectWithValue }) => {
  try {
    return await portfolioService.getProfile();
  } catch (error) {
    return rejectWithValue(error.message);
  }
});

export const fetchProjects = createAsyncThunk('portfolio/projects', async (_, { rejectWithValue }) => {
  try {
    return await portfolioService.getProjects();
  } catch (error) {
    return rejectWithValue(error.message);
  }
});

export const fetchTracks = createAsyncThunk('portfolio/tracks', async (_, { rejectWithValue }) => {
  try {
    return await portfolioService.getTracks();
  } catch (error) {
    return rejectWithValue(error.message);
  }
});

const portfolioSlice = createSlice({
  name: 'portfolio',
  initialState: {
    profile: null,
    projects: [],
    tracks: [],
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
      })
      .addCase(fetchProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchProjects.fulfilled, (state, action) => {
        state.projects = action.payload.projects || [];
      })
      .addCase(fetchProjects.rejected, (state, action) => {
        state.error = action.payload;
      })
      .addCase(fetchTracks.fulfilled, (state, action) => {
        state.tracks = action.payload.tracks || [];
      })
      .addCase(fetchTracks.rejected, (state, action) => {
        state.error = action.payload;
      });
  }
});

export default portfolioSlice.reducer;
