import axios from 'axios';
// import logger from './logService';
// import { toast } from 'react-toastify';
axios.interceptors.response.use(null, (error) => {
  const expectedError =
    error.response && error.response.status >= 400 && error.response.status < 500;

  if (!expectedError) {
    console.log(error);
    // toast.error('An unexpected error occurrred.');
  }

  return Promise.reject(error);
});

function setBearer(bearerToken) {
  axios.defaults.headers.common['Authorization'] = bearerToken;
}
function setMidToken(midToken) {
  axios.defaults.headers.common['midToken'] = midToken;
}
function setEnvironment(environment) {
  axios.defaults.headers.common['environment'] = environment;
}
function setUserType(userType) {
  axios.defaults.headers.common['userType'] = userType;
}
function setLanguage(language) {
  axios.defaults.headers.common['language'] = language;
}

function setHeaderValue(headerName, value) {
  axios.defaults.headers.common[headerName] = value;
}
export default {
  get: axios.get,
  post: axios.post, 
  put: axios.put,
  delete: axios.delete,
  request: axios.request,
  setBearer,
  setMidToken,
  setEnvironment,
  setUserType,
  setLanguage,
  setHeaderValue
};
