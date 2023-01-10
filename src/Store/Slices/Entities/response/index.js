import { createSlice } from '@reduxjs/toolkit';
import { apiCallInitiation } from '../../../Middleware/Api/Actions';
import APIRequest, {
  APIRequestSeq,
  APIRequestSeqLoad,
} from '../../../../App/Utils/Helper/APIHelper';
import { useDispatch, useSelector } from 'react-redux';

import dataService from '../../../../Common/Services/DataService';
import formService from '../../../../Common/Services/FormService';
import { SHOW_LOADER } from '../../Loader/index';

const slice = createSlice({
  name: 'response',
  initialState: {
    isSubmitLoading: false,
    isSubmissionReceived: false,
    completedSteps: [],
    loading: false,
    lastFetch: null,
    forms: {},
    formsData: {},
    mulitpleFormValidation: 0,
    onLoadResponseList: {},
    onNextResponseList: {},
    onLogin: {},
    formValues: {},
    isAPICallInProgress: false,
  },
  reducers: {
    apiRequested: (response, action) => {
      return { ...response, loading: true };
    },

    apiReceived: (response, action) => {
      const forms = {
        ...response.forms,
        [action.payload.requestData.form]: action.payload.responseData,
      };
      return {
        ...response,
        forms: forms,
        loading: false,
        lastFetch: Date.now(),
      };
    },

    apiRequestFailed: (response, action) => {
      return { ...response, loading: false };
    },
    UPDATE_FORM: (response, action) => {
      const { formName, updatedValue } = action.payload;
      const tempStepper = { ...response };
      tempStepper.formsData = {
        ...tempStepper.formsData,
        [formName]: updatedValue,
      };
      // if (tempStepper.completedSteps.indexOf(formName) == -1) {
      //   tempStepper.completedSteps = [...tempStepper.completedSteps, formName];
      // }
      return { ...response, ...tempStepper };
    },

    SUBMIT: (response, action) => {
      return { ...response, isSubmitLoading: true };
    },
    SUBMISSION_RECEIVED: (response, action) => {
      return {
        ...response,
        isSubmitLoading: false,
        isSubmissionReceived: true,
      };
    },

    formValidation: (response, action) => {
      return {
        ...response,
        mulitpleFormValidation: response.mulitpleFormValidation + 1,
      };
    },
    formChange: (response, action) => {
      let changes = { [action.payload.parenFormName]: action.payload.values };
      const newFormValues = {
        ...response.formValues,
        ...changes,
      };
      return {
        ...response,
        formValues: newFormValues,
      };
    },
    onNextAPI: (response, action) => {
      const apiResponseData = {
        ...response.onNextResponseList,
        ...action.payload,
      };
      return {
        ...response,
        onNextResponseList: apiResponseData,
        isAPICallInProgress: action.payload.isAPICallInProgress,
        loading: false,
        lastFetch: Date.now(),
      };
    },
    onLoginAPI: (response, action) => {
      const apiResponseData = {
        ...response.onLogin,
        ...action.payload,
      };
      return {
        ...response,
        onLogin: apiResponseData,
        loading: false,
        lastFetch: Date.now(),
      };
    },
    onLoadAPI: (response, action) => {
      const apiResponseData = {
        ...response.onLoadResponseList,
        ...action.payload,
      };
      return {
        ...response,
        isAPICallInProgress: action.payload.isAPICallInProgress,
        onLoadResponseList: apiResponseData,
        loading: false,
        lastFetch: Date.now(),
      };
    },
    updateCallStatus: (response, action) => {
      return {
        ...response,
        isAPICallInProgress: action.payload.isAPICallInProgress,
      };
    }, 
    logoutUserResponse: (response) => {
      return {
        isSubmitLoading: false,
        isSubmissionReceived: false,
        completedSteps: [],
        loading: false,
        lastFetch: null,
        forms: {},
        formsData: {},
        mulitpleFormValidation: 0,
        onLoadResponseList: {},
        onNextResponseList: {},
        onLogin: {},
        formValues: {},
        isAPICallInProgress: false,
      };
    },
  },
});

export const {
  apiReceived,
  apiRequested,
  apiRequestFailed,
  UPDATE_FORM,
  SUBMIT,
  SUBMISSION_RECEIVED,
  onNextAPI,
  onLoadAPI,
  onLoginAPI,
  updateCallStatus,
  logoutUserResponse
} = slice.actions;

export default slice.reducer;
const { formValidation, formChange } = slice.actions;

export const getForm = (url, formName) => (dispatch, getState) => {
  return dispatch(
    apiCallInitiation({
      url: url,
      method: 'POST',
      data: { form: formName },
      onStart: apiRequested.type,
      onSuccess: apiReceived.type,
      onError: apiRequestFailed.type,
    })
  );
};

export const validationTriggered = () => (dispatch, getState) => {
  return dispatch(formValidation());
};
export const handleFormChange = (parenFormName, values) => (dispatch, getState) => {
  return dispatch(
    formChange({
      parenFormName,
      values,
    })
  );
};

export const getElementsDetail = (formName) => (state) => state.forms[formName].elements;

export const APIRequestAction = (args, apiCalls) => async (dispatch) => {
  /**
   *  To make indivudual api all
   *  Example : (call made in Tissues)
   */
  if (!(apiCalls?.apiconfig?.loader === false)) dispatch(SHOW_LOADER(true));
  let response = await dataService.getAPIResponse(args, apiCalls);
  if (apiCalls?.apiconfig?.saveInRedux && apiCalls?.apiconfig?.responseIdentifier)
    //save in redux based on usint reduxIndentifier.
    dispatch(onLoadAPI({ data: { [apiCalls.apiconfig.responseIdentifier]: response } }));
  // checking wheather loader is swiched off in default
  if (!(apiCalls?.apiconfig?.loader === false)) dispatch(SHOW_LOADER(false));
  return response;
};

export const APIRequestParallel = (apiCalls, args) => async (dispatch) => {
  /** making multiple api calls in parallel
   * example : making apicalls in homepage (contract, invoices and qoute at the same time)
   **/
  dispatch(SHOW_LOADER(true));
  let response = await APIRequest(apiCalls, args);
  dispatch(onLoadAPI({ ...response }));
  dispatch(SHOW_LOADER(false));
  return response;
};

export const APIRequestSequential2 = (apiCalls, args) => async (dispatch) => {
  /** making multiple api calls in parallel
   * example : making apicalls in homepage (contract, invoices and qoute at the same time)
   **/
  dispatch(SHOW_LOADER(true));
  let response = await APIRequestSeqLoad(apiCalls, args);

  dispatch(onLoadAPI({ ...response }));
  dispatch(SHOW_LOADER(false));
  return response;
};

export const APIRequestSequential = (apiCalls, args) => async (dispatch) => {
  /** making multiple api calls in Sequentially
   * example : making apicalls in bills (getAllPossibleAccountsForClient  based on       searchFinancialOperations api call)
   **/
  dispatch(SHOW_LOADER(true));
  let response = await APIRequestSeq(apiCalls, args);
  dispatch(onNextAPI({ ...response }));
  dispatch(SHOW_LOADER(false));
  return response;
};

export const submitForm = (formData, bearerToken, SetContentData, url) => async (dispatch) => {
  dispatch(SHOW_LOADER(true));
  let response = await formService.submitForm(formData, bearerToken, SetContentData, url);
  dispatch(SHOW_LOADER(false));
  return response;
};

export const getOptions = (url, obj) => async (dispatch) => {
  dispatch(SHOW_LOADER(true));
  let response = await formService.getOptions(url, obj);
  dispatch(SHOW_LOADER(false));
  return response;
};

export const getResponseState = (url, obj) => async (dispatch, getState) => {
  // dispatch(SHOW_LOADER(true));
  // let response = await formService.getOptions(url, obj);
  // dispatch(SHOW_LOADER(false));
  return getState;
};

export const getElements =
  (
    formName,
    formElements,
    formLayoutType,
    SetContentData,
    parentFrom,
    currentLanguage = '',
    userType = '',
    clientId
  ) =>
  async (dispatch) => {
    dispatch(SHOW_LOADER(true));
    let response = await dataService.getElements(
      formName,
      formElements,
      formLayoutType,
      SetContentData,
      parentFrom,
      (currentLanguage = ''),
      (userType = ''),
      clientId
    );
    dispatch(SHOW_LOADER(false));
    return response;
  };
