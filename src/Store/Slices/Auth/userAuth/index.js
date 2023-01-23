import { createSlice } from '@reduxjs/toolkit';
import { apiCallInitiation } from '../../../Middleware/Api/Actions';
import { apiConstants } from '../../../../Common/Constants';
import http from '../../../../Common/Services/HttpService';
import { dispatch } from 'd3';

let userType = '';
let environment = '';
const slice = createSlice({
  name: 'userAuth',
  initialState: {
    data: {},
    clientId: 'C0000000001',
    loading: false,
    lastFetch: null,
    userType: "",
    environment: "Acceptance 6.0 French"
  },
  reducers: {
    apiRequested: (userAuth, action) => {
      userAuth.loading = true;
    },

    updateEnvironment: (response, action) => {
      return {
        ...response,
        ...action.payload,
      };
    },
    apiReceived: (userAuth, action) => {
      //code change  for adding _Result in response
      userAuth.data = action.payload._Result;
      if (userAuth.data ) {
        if (userAuth.data.access_token){
          http.setBearer(userAuth.data.access_token);
        }
        if (userAuth.data.mid_token){
          http.setMidToken(userAuth.data.mid_token);
        }
      }
      //http.setBearer(`bearer ${userAuth.data.access_token}` );
      userAuth.loading = false;
      userAuth.userType = userType;
      userAuth.environment = environment;
    },

    apiRequestFailed: (userAuth, action) => {
      userAuth.loading = false;
    },
    logoutUser: (userAuth) => {
      console.log('logout')
      //code change  for adding _Result in response
      userAuth.data = {};
      userAuth.lastFetch = null;
      userAuth.loading = false;
      userAuth.userType = "";
      userAuth.environment =  "Acceptance 6.0 French";
    },
  },
});
export const { apiReceived, apiRequested, apiRequestFailed, updateEnvironment, logoutUser } = slice.actions;
export const callBearer = (bearerData) => (dispatch, getState) => {
  userType = bearerData.userType;
  environment = bearerData.environment;
  return dispatch(
    apiCallInitiation({
      url: apiConstants.USER_URL.getBearer,
      method: 'POST',
      data: bearerData.loginDetails,
      onStart: apiRequested.type,
      onSuccess: apiReceived.type,
      onError: apiRequestFailed.type,
    })
  );
};

export const callRecaptchaValidator = (token) => (dispatch) => {
  return dispatch(
    apiCallInitiation({
      url: apiConstants.USER_URL.recaptchaValidator,
      method: 'POST',
      data: {key: token},
      onStart: apiRequested.type,
      onSuccess: apiReceived.type,
      onError: apiRequestFailed.type,
    })
  );
};
export default slice.reducer;
