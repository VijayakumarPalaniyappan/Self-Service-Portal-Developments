export const apiConstants = {
  BASE_URL: 'http://localhost:5000',
  HEADERS: {
    'Access-Control-Allow-Origin': '*',
  },
  DEMOGRAPHIC_URL: {
    getPerson: '/getPerson',
    savePerson: '/makesave',
  },
  USER_URL: {
    getBearer: '/bearerToken',
    userLegalEntitiy: '/userLegalEntitiy',
    recaptchaValidator: '/recaptchaValidator',
  },
  CONSTANTS_URL: {
    getConstants: '/getConstants',
  },
  //get theme

  THEMES_URL: {
    getThemes: '/getThemes',
    getAvailableThemeNames: '/getAvailableThemeNames',
    getConfiguredTheme: '/getConfiguredTheme'
  },
};
