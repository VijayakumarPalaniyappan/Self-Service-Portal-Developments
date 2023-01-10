import { createSlice } from '@reduxjs/toolkit';

const slice = createSlice({
  name: 'loader',
  initialState: {
    loader: false,
  },
  reducers: {
    SHOW_LOADER: (loader, action) => {
      return { ...loader, loader: action.payload };
    },
  },
});

export const { SHOW_LOADER } = slice.actions;

export default slice.reducer;
