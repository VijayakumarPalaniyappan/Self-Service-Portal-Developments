import { createSlice } from '@reduxjs/toolkit';

const slice = createSlice({
  name: 'disableButton',
  initialState: {
    disabledContinueBtn: false,
    disabledSubmitBtn: false,
    codeIsEntered: false,
    disableRegisterationProcess: false,
    disableProductSelection:true
  },
  reducers: {
    // action => action handler
    DISABLE_CONTINUE_BUTTON: (disableButton, action) => {
      disableButton.disabledContinueBtn= action.payload.disabled;
    },
    DISABLE_SUBMIT_BUTTON: (disableButton, action) => {
      disableButton.disabledSubmitBtn= action.payload.disabled;
    },
    DISABLE_ENTER_CODE: (disableButton, action) => {
      disableButton.codeIsEntered= action.payload.codeIsEntered;
    },
    DISABLE_PROCESS: (disableButton, action) => {
      disableButton.disableRegisterationProcess= action.payload.disabled;
    },
    DISABLE_PRODUCT_SELECTION: (disableButton, action) => {
      disableButton.disableProductSelection= action.payload.disabled;
    },
  },
});

export const { DISABLE_CONTINUE_BUTTON, DISABLE_SUBMIT_BUTTON, DISABLE_ENTER_CODE , DISABLE_PROCESS,DISABLE_PRODUCT_SELECTION} = slice.actions;

export default slice.reducer;
