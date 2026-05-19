import { createSlice } from '@reduxjs/toolkit';

const savedTheme = localStorage.getItem('portfolio_theme') || 'dark';
document.documentElement.dataset.theme = savedTheme;

const themeSlice = createSlice({
  name: 'theme',
  initialState: {
    mode: savedTheme
  },
  reducers: {
    toggleTheme: (state) => {
      state.mode = state.mode === 'dark' ? 'light' : 'dark';
      localStorage.setItem('portfolio_theme', state.mode);
      document.documentElement.dataset.theme = state.mode;
    },
    setTheme: (state, action) => {
      state.mode = action.payload;
      localStorage.setItem('portfolio_theme', state.mode);
      document.documentElement.dataset.theme = state.mode;
    }
  }
});

export const { toggleTheme, setTheme } = themeSlice.actions;
export default themeSlice.reducer;
