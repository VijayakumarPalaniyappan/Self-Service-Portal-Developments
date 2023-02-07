import { createSlice } from '@reduxjs/toolkit';

const slice = createSlice({
  name: 'disableButton',
  initialState: {
    disabledContinueBtn: false,
    disabledSubmitBtn: false,
    codeIsEntered: false,
    disableRegisterationProcess: false,
    disableProductSelection:true,
    changeButtonWidth: false,
    stepsButton: false,
    CoverageSelection: false,
    IdTheft: false,
    LegalCoverage : false,
    CriticalIllness: false,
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
    CHANGE_BUTTON_WIDTH: (disableButton, action) => {
      if(action.payload.currentStep){
        let key = action.payload.currentStep;
        disableButton[key] = action.payload.status;
      }
    },
  },
});

export const { DISABLE_CONTINUE_BUTTON, DISABLE_SUBMIT_BUTTON, DISABLE_ENTER_CODE , DISABLE_PROCESS,DISABLE_PRODUCT_SELECTION, CHANGE_BUTTON_WIDTH} = slice.actions;

export default slice.reducer;
