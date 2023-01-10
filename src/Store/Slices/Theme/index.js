import { createSlice } from '@reduxjs/toolkit';
import appConfig from '../../../appConfig';
import { apiCallInitiation } from '../../Middleware/Api/Actions';
import { apiConstants } from '../../../Common/Constants';
import defaultTheme from '../../../Theming/Themes/defaultTheme';

const slice = createSlice({
  name: 'theme',
  initialState: {
    selectedThemeData: defaultTheme,
    selectedThemeDataToUpdate: {},
    currentTheme: appConfig.theme.currentTheme,
    configuredTheme: appConfig.theme.currentTheme,
    availableThemes: [],
  },

  reducers: {
    // action => action handler
    apiRequested: (theme, action) => {
      theme.loading = true;
    },

    apiReceivedForThemeData: (theme, action) => {
      let payload = action.payload;
      theme.selectedThemeData = { ...theme.data, ...payload };
      // theme.availableThemes = { ...theme.availableThemes, ...payload };
      theme.loading = false;
      theme.lastFetch = Date.now();
    },

    apiReceivedForThemeNames: (theme, action) => {
      let payload = action.payload._Result;
      // theme.selectedThemeData = { ...theme.selectedThemeData, ...payload };
      theme.availableThemes = { ...theme.data, ...payload };
      theme.loading = false;
      theme.lastFetch = Date.now();
    },

    apiReceivedForUpdateTheme: (theme, action) => {
      let payload = action.payload._Result;
      // theme.selectedThemeData = { ...theme.selectedThemeData, ...payload };
      theme.selectedThemeDataToUpdate = { ...theme.data, ...payload };
      theme.loading = false;
      theme.lastFetch = Date.now();
    },

    apiReceivedForConfigureTheme: (theme, action) => {
      let payload = action.payload;
      // theme.selectedThemeData = { ...theme.selectedThemeData, ...payload };
      theme.configuredTheme = payload;
      theme.loading = false;
      theme.lastFetch = Date.now();
    },

    apiRequestFailed: (theme, action) => {
      theme.loading = false;
    },

    CHANGE_THEME: (theme, action) => {
      return { ...theme, currentTheme: action.payload };
    },
    UPDATE_THEME: (theme, action) => {
      return { ...theme, updateTheme: action.payload };
    },
    CONFIGURE_THEME: (theme, action) => {
      return { ...theme, configureTheme: action.payload };
    },
  },
});

//Code to get the selected theme data values from db
export const getSelectedThemeDataFromDb = (element) => (dispatch, getState) => {
  return dispatch(
    //Code to get themes data from Mongo DB
    apiCallInitiation({
      url: apiConstants.THEMES_URL.getThemes,
      method: 'POST',
      data: { themeName: element },
      onStart: apiRequested.type,
      onSuccess: apiReceivedForThemeData.type,
      onError: apiRequestFailed.type,
    })
  );
};



//Code to get the configured theme data values from db
export const getConfiguredThemeDataFromDb = (element) => (dispatch, getState) => {
  return dispatch(
    //Code to get themes data from Mongo DB
    apiCallInitiation({
      url: apiConstants.THEMES_URL.getConfiguredTheme,
      method: 'POST',
      data: { clientId: element },
      onStart: apiRequested.type,
      onSuccess: apiReceivedForConfigureTheme.type,
      onError: apiRequestFailed.type,
    })
  );
};

//Api code to get all the theme names from database
export const getAllThemeNamesFromDb = (clientId) => (dispatch, getState) => {
  //Get the client id

  return dispatch(
    apiCallInitiation({
      url: apiConstants.THEMES_URL.getAvailableThemeNames,
      method: 'POST',
      data: { clientId: clientId },
      onStart: apiRequested.type,
      onSuccess: apiReceivedForThemeNames.type,
      onError: apiRequestFailed.type,
    })
  );
};

//Code to get the selected theme data values from db
export const getThemeToUpdateFromDb = (element) => (dispatch, getState) => {
  return dispatch(
    //Code to get themes data from Mongo DB
    apiCallInitiation({
      url: apiConstants.THEMES_URL.getThemes,
      method: 'POST',
      data: { themeName: element },
      onStart: apiRequested.type,
      onSuccess: apiReceivedForUpdateTheme.type,
      onError: apiRequestFailed.type,
    })
  );
};


//Configure theme to db
//Code to get the selected theme data values from db
export const getThemeToUpdateFromDb1 = (element) => (dispatch, getState) => {
  return dispatch(
    //Code to get themes data from Mongo DB
    apiCallInitiation({
      url: apiConstants.THEMES_URL.getThemes,
      method: 'POST',
      data: { selectedTheme: element },
      onStart: apiRequested.type,
      onSuccess: apiReceivedForUpdateTheme.type,
      onError: apiRequestFailed.type,
    })
  );
};

export const {
  apiReceivedForThemeData,
  apiReceivedForThemeNames,
  apiReceivedForUpdateTheme,
  apiReceivedForConfigureTheme,
  apiRequested,
  apiRequestFailed,
  CHANGE_THEME,
  UPDATE_THEME,
  CONFIGURE_THEME,
} = slice.actions;

export default slice.reducer;
