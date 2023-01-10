import { createSlice } from '@reduxjs/toolkit';

const slice = createSlice({
  name: 'registeration',
  initialState: {
    editEmail: true,
    editPhone: true,
    shouldClearInput: false,
    clearCode: false,
    email: '',
    phone: '',
    emailVerified: false,
    phoneVerified: false,
    codeValue: '',
    emailError: false,
    emailBeReadOnly: false,
    phoneBeReadOnly: false,
    elementToCheck: '',
    elementHasError: false,
    hideVerifyButton: false,
    hideVerifyEmailButton: false,
    disableVerifyEmailButton: "UserAccountVerifyEmail.verifyEmail"
  },
  reducers: {
    // action => action handler
    EDIT_EMAIL: (registeration, action) => {
      return {
        ...registeration,
      email: action.payload.email,
      editEmail: action.payload.editEmail,
      //inputBeReadOnly: true,
      emailVerified: action.payload.emailVerified,
      shouldClearInput: action.payload.shouldClearInput,
      clearCode: action.payload.clearCode}
    },
    EDIT_PHONE: (registeration, action) => {
      return {
        ...registeration,
      editPhone: action.payload.editPhone,
      shouldClearInput: action.payload.shouldClearInput,
      clearCode: action.payload.clearCode}
    },
    CLEAR_INPUT: (registeration, action) => {
      return {
        ...registeration,
      shouldClearInput: action.payload.shouldClearInput}
    },
    ADD_EMAIL: (registeration, action) => {
      return {
        ...registeration,
      email: action.payload.email,
      inputBeReadOnly: true,
      editEmail: false}

    },
    ADD_PHONE: (registeration, action) => {
      return {
        ...registeration,
      phone: action.payload}
    },
    CODE_VALUE: (registeration, action) => {
      return {
        ...registeration,
      codeValue: action.payload}
    },
    EMAIL_ERROR: (registeration, action) => {
      return {
        ...registeration,
      emailError: action.payload}
    },
    EMAIL_BE_READ_ONLY: (registeration, action) => {
      return {
        ...registeration,
        emailBeReadOnly: action.payload,
        editEmail: false
      }
    },
    PHONE_BE_READ_ONLY: (registeration, action) => {
      return {
        ...registeration,
        phoneBeReadOnly: action.payload,
        editPhone: false
      }
    },
    EDIT_EMAIL_VALUE: (registeration, action) => {
      return {
        ...registeration,
      shouldClearInput: false, 
      clearCode: '',
      editEmail: true}
    },
    EDIT_ELEMENT_ERROR: (registeration, action) => {
      return {
        ...registeration,
        elementToCheck: action.payload.elementToCheck, 
        elementHasError: action.payload.elementHasError, 
      }
    },
    HIDE_VERIFY_BUTTON: (registeration, action) => {
        registeration.hideVerifyButton= action.payload;
    },
    HIDE_VERIFY_EBUTTON: (registeration, action) => {
      registeration.hideVerifyEmailButton= action.payload;
  },
    DISABLE_VERIFY_BUTTON: (registeration, action) => {
      registeration.hideVerifyButton= action.payload;
  },
    HIDE_VERIFY_EMAIL_BUTTON: (registeration, action) => {
      registeration.disableVerifyEmailButton= action.payload;
  },
    CLEAR_REGISTERATION: (registeration, action) => {
      return {
        ...registeration,
      email: action.payload.email,
      phone: action.payload.phone}
    },
  },
});

export const { EDIT_EMAIL, EDIT_PHONE, CLEAR_INPUT, ADD_EMAIL, ADD_PHONE , CODE_VALUE, EMAIL_ERROR, DISABLE_VERIFY_BUTTON,HIDE_VERIFY_EBUTTON,HIDE_VERIFY_BUTTON,HIDE_VERIFY_EMAIL_BUTTON, EDIT_EMAIL_VALUE,EMAIL_BE_READ_ONLY, PHONE_BE_READ_ONLY, EDIT_ELEMENT_ERROR, CLEAR_REGISTERATION} = slice.actions;

export default slice.reducer;
