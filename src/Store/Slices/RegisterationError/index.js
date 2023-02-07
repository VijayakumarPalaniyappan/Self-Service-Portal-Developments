import { createSlice } from '@reduxjs/toolkit';

const slice = createSlice({
  name: 'registerationError',
  initialState: {
    hasError: false,
    errorCount:0,
    hideErrorMessage: false,
    hideCol: false,
    isYesradioSelected: false,
    showAlert: false,
    employeeBadRequest: false,
    employeeBadRequestObj: {},
    employeeBadRequestCounts: 0,
    policyRadioClicked : null,
    coverageRadioClicked : null,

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
    RADIO_YES_SELECTED: (registerationError, action) => {
      registerationError.isYesradioSelected= action.payload;
    },
    RADIO_DISCLOSURE_SELECTED: (registerationError, action) => {
      registerationError.isYesradioDisclosureSelected= action.payload;
    },
    RADIO_DISCLOSURE_SELECTED_IDTHEFT: (registerationError, action) => {
      registerationError.isYesradioDisclosureSelectedIdTheft= action.payload;
    },
    RADIO_DISCLOSURE_SELECTED_TRAVEL: (registerationError, action) => {
      registerationError.isYesradioDisclosureSelectedTravel= action.payload;
    },
    COVERAGE_RADIO_CLICKED : (registerationError, action) => {
      registerationError.coverageRadioClicked= action.payload;
    },
    POLICY_RADIO_CLICKED : (registerationError, action) => {
      registerationError.policyRadioClicked= action.payload;
    },
  },
});


export const { HAS_ERROR, HIDE_ERROR_MESSAGE, HIDE_COL, SHOW_ALERT, EMP_BAD_REQUEST, LOCK_CONTINUE_BUTTON ,RADIO_YES_SELECTED,RADIO_DISCLOSURE_SELECTED,COVERAGE_RADIO_CLICKED,POLICY_RADIO_CLICKED,RADIO_DISCLOSURE_SELECTED_IDTHEFT,RADIO_DISCLOSURE_SELECTED_TRAVEL } = slice.actions;

export default slice.reducer;
