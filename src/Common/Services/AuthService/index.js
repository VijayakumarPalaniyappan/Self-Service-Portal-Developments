import http from '../HttpService';
import { apiConstants } from '../../Constants';
import appConfig from '../../../appConfig';
const apiEndpoint = appConfig.SSP_MID_URL + '/auth';
const tokenKey = 'token';
login();
export async function login(email, password) {
  http.setBearer(getBearer());
  const { data } = await http.get(appConfig.SSP_MID_URL + '/getBearerToken');
}

export function loginWithBearer() {}

export function logout() {}

export function getCurrentUser() {
  try {
    return null;
  } catch (ex) {
    return null;
  }
}

export async function getBearer() {
  return await http.get(appConfig.SSP_MID_URL + '/getBearerToken');
}

export default {
  login,
  loginWithBearer,
  logout,
  getCurrentUser,
  getBearer,
};
