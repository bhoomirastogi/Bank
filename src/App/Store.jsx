import { configureStore } from '@reduxjs/toolkit';
import bankReducer from '../Features/Bank';

export const store = configureStore({
  reducer: {
    bank: bankReducer
  }
});
