import { createSlice } from '@reduxjs/toolkit';

const slice = createSlice({
  name: 'registerationError',
  initialState: {
    hasError: false,
    errorCount:0,
    hideErrorMessage: false,
    hideCol: false,
    showAlert: false,
    employeeBadRequest: false,
    employeeBadRequestObj: {},
    employeeBadRequestCounts: 0,

    //employeeBadRequestCounts: 1,
    lockContinueButton: false
  },
  reducers: {
    // action => action handler
    // HAS_ERROR: (registerationError, action) => {
    //   return {
    //   ...registerationError,
    //   hasError: action.payload.hasError,
    //   // registerationError.errorCount=registerationError.errorCount + 1;
    //   errorCount: action.payload.errorCount}
    // },
    EMP_BAD_REQUEST: (registerationError, action) => {
      console.log('dispatch')
      //registerationError.employeeBadRequestObj= action.payload;
     //registerationError.employeeBadRequestCounts= registerationError.employeeBadRequestCounts +1

       registerationError.employeeBadRequestCounts= action.payload
    },
    LOCK_CONTINUE_BUTTON: (registerationError, action) => {
      //registerationError.employeeBadRequest= action.payload;
     registerationError.lockContinueButton= action.payload

      // registerationError.errorCount= action.payload.errorCount
    },
    HAS_ERROR: (registerationError, action) => {
      console.log('dispatch')
      registerationError.hasError= action.payload.hasError;
      registerationError.errorCount=registerationError.errorCount + 1;
      //registerationError.errorCount= action.payload.errorCount
    },
    SHOW_ALERT: (registerationError, action) => {
      registerationError.showAlert= action.payload;
    },
    HIDE_ERROR_MESSAGE: (registerationError, action) => {
      return {
     ...registerationError,
      hideErrorMessage: action.payload}
    },
    HIDE_COL: (registerationError, action) => {
      return {
        ...registerationError,
      hideCol: action.payload}
    },
  },
});

export const { HAS_ERROR, HIDE_ERROR_MESSAGE, HIDE_COL, SHOW_ALERT, EMP_BAD_REQUEST, LOCK_CONTINUE_BUTTON } = slice.actions;

export default slice.reducer;
