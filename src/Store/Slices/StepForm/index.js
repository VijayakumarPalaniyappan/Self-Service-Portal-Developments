import { createSlice } from '@reduxjs/toolkit';

const slice = createSlice({
  name: 'stepForm',
  initialState: {
    hideContinueBtn: false,
    hideBackBtn: false,
    productData:{},
    currentStep:""
 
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
    CURRENT_STEP: (stepForm, action) => {
      stepForm.currentStep = action.payload.currentStep
    },
    STEP_KEYS: (stepForm, action) => {
      stepForm.stepKeys = action.payload.stepKeys
    },
   
   
  },
});

export const { HIDE_CONTINUE_BUTTON, HIDE_BACK_BUTTON,GET_DATA,CURRENT_STEP,STEP_KEYS} = slice.actions;

export default slice.reducer;
