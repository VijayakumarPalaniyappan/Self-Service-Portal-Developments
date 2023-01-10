import { createSlice } from '@reduxjs/toolkit';

const slice = createSlice({
  name: 'startTimer',
  initialState: {
    start: false,
    stop: true
  },
  reducers: {
    // action => action handler
    COUNT_DOWN: (startTimer, action) => {
      startTimer.start= action.payload.start;
      startTimer.stop= action.payload.stop;
    }
  },
});

export const { COUNT_DOWN } = slice.actions;

export default slice.reducer;
