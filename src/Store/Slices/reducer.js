import { combineReducers } from 'redux';
import entitiesReducer from './Entities';
import authReducer from './Auth';
import languageReducer from './Language';
import themeReducer from './Theme';
import processReducer from './Process';
import loader from './Loader';
import forgotUserReducer from './ForgotUser';
import registerationErrorReducer from './RegisterationError';
import registerationReducer from './Registeration';
import startTimerReducer from './StartTimer';
import disableButtonReducer from './DisableButton'
import employeeProfileReducer from './EmployeeProfile';
import hideShowRowReducer from './HideShowRow';
import stepFormReducer from './StepForm'
import insuredInfoReducer from './InsuredInfo'

export default combineReducers({
  entities: entitiesReducer,
  auth: authReducer,
  language: languageReducer,
  theme: themeReducer,
  process: processReducer,
  // themeValues: themeValuesReducer,
  loader: loader,
  forgotUser: forgotUserReducer,
  registerationError: registerationErrorReducer,
  registeration: registerationReducer,
  startTimer: startTimerReducer,
  disableButton: disableButtonReducer,
  employeeProfile: employeeProfileReducer,
  hideShowRow: hideShowRowReducer,
  stepForm: stepFormReducer,
  insuredInfo: insuredInfoReducer

});
