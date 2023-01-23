import { createSlice } from '@reduxjs/toolkit';

const slice = createSlice({
  name: 'stepForm',
  initialState: {
    hideContinueBtn: false,
    hideBackBtn: false,
    productData:{}
 
  },
  reducers: {
    // action => action handler
    HIDE_CONTINUE_BUTTON: (stepForm, action) => {
      stepForm.hideContinueBtn= action.payload.hideContinueBtn;
    },
    HIDE_BACK_BUTTON: (stepForm, action) => {
      stepForm.hideBackBtn= action.payload.hideBackBtn;
    },
    GET_DATA: (stepForm, action) => {
      stepForm.productData = action.payload.productData
    },
   
  },
});

export const { HIDE_CONTINUE_BUTTON, HIDE_BACK_BUTTON,GET_DATA} = slice.actions;

export default slice.reducer;
