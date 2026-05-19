import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice.js';
import contactReducer from '../features/contact/contactSlice.js';
import portfolioReducer from '../features/portfolio/portfolioSlice.js';
import themeReducer from '../features/theme/themeSlice.js';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    contact: contactReducer,
    portfolio: portfolioReducer,
    theme: themeReducer
  }
});
