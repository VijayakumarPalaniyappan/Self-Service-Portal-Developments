import React from 'react';
import PropTypes from 'prop-types';
//import './styles.css';
import { Styles } from './styles';
import { getValueFromKeyString } from '../../Utils/Helper/GetValueFromKeyString';
import { Modal } from 'bootstrap';
import { Icon } from '../../Atoms';
import $ from 'jquery';
import { useState, useEffect } from 'react';
import Loader from '../../Atoms/Loader';
import { COUNT_DOWN } from '../../../Store/Slices/StartTimer';
import { useDispatch, useSelector } from 'react-redux';
import {
  CLEAR_CODE,
  CLEAR_INPUT,
  EDIT_ELEMENT_ERROR,
  EDIT_EMAIL,
  EDIT_EMAIL_VALUE,
  EDIT_PHONE,
  EMAIL_BE_READ_ONLY,
  EMAIL_ERROR,
  HIDE_VERIFY_BUTTON,
  PHONE_BE_READ_ONLY,
} from '../../../Store/Slices/Registeration';
import {
  CHANGE_BUTTON_WIDTH,
  DISABLE_CONTINUE_BUTTON,
  DISABLE_ENTER_CODE,
  DISABLE_PROCESS,
  DISABLE_SUBMIT_BUTTON,
} from '../../../Store/Slices/DisableButton';
import toast from 'react-hot-toast';
import { logoutUser } from '../../../Store/Slices/Auth/userAuth';
import { logoutUserEntity } from '../../../Store/Slices/Auth/loggedUserEntity';
import { APIRequestParallel, logoutUserResponse } from '../../../Store/Slices/Entities/response';
import http from '../../../Common/Services/HttpService/index';
import { HIDE_COL, HIDE_ERROR_MESSAGE, SHOW_ALERT } from '../../../Store/Slices/RegisterationError';
import { RESET_PASSWORD, RETRIEVE_USER } from '../../../Store/Slices/ForgotUser';
import { HIDE_ROW } from '../../../Store/Slices/HideShowRow';
import {
  SET_DEPENDENT_ELIGIBILITY,
  SET_ELIGIBILITY_MESSAGES,
  DISABLE_ANSWERS_RADIO_STATUS,
  ENABLE_ANSWERS_RADIO_STATUS,
  SET_EDIT_ANSWERS,
  SKIP_PRODUCT,
  NOT_ELIGIBLE_DEPENDENT,
  SHOWED_ERROR,
} from '../../../Store/Slices/InsuredInfo';
import { SET_All_INACTIVE } from '../../../Store/Slices/InsuredInfo';

const Button = (props) => {
  const {
    stpClick,
    id,
    name,
    hidden,
    hideElement,
    modalPopUp,
    buttonGroup,
    onClick,
    icon,
    onMouseEnter,
    onMouseLeave,
    className,
    children,
    content,
    loading = false,
    disabled,
    rounded,
    outline,
    setActivateButton,
    result,
    mulitpleIndex,
    noBackground,
    modalName,
    expression,
    formName = '',
    showContent = [],
    link,
    config = {},
    timer,
    shouldCallTimer,
    buttonForEmail,
    buttonForPhone,
    iconButton,
    images,
    buttonName,
    isRegisteration,
    backButton,
    shouldDisableContinue,
    shouldEnableContinue,
    buttonPurpose,
    onClickApiCall,
    errorFound,
    continueBtnSpecial,
    registerOrRetrieve,
    modalButton,
    contentDataForm,
    shouldShowOnYes,
    hideButton,
    flexPlacement,
    currentStep,
    ...rest
  } = props;
  let testAnswers = [];
  let shouldControlRadio = currentStep === 'CoverageSelection' || false;
  // if(name ==='DependentInformation.save') console.log(disabled)
  let { disabledSubmitBtn, codeIsEntered, disableRegisterationProcess } = useSelector(
    (storeState) => storeState.disableButton
  );
  const { hideRow, isYesradioSelected } = useSelector(
    (storeState) => storeState.registerationError
  );
  const radioSelectedValue = useSelector(
    (storeState) => storeState?.employeeProfile?.radioSelectedValue
  );
  const radioSelectedValueIDTheft = useSelector(
    (storeState) => storeState?.employeeProfile?.radioSelectedValueIDTheft
  );
  const radioSelectedValueLegalCoverage = useSelector(
    (storeState) => storeState?.employeeProfile?.radioSelectedValueLegalCoverage
  );

  const radioSelectedValueTravel = useSelector(
    (storeState) => storeState?.employeeProfile?.radioSelectedValueTravel
  );

  const { isYesradioDisclosureSelected } = useSelector(
    (storeState) => storeState.registerationError
  );
  const { isYesradioDisclosureSelectedIdTheft } = useSelector(
    (storeState) => storeState.registerationError
  );

  const {  isYesradioDisclosureSelectedTravel} = useSelector((storeState) => storeState.registerationError);

  const { policyRadioClicked, coverageRadioClicked } = useSelector(
    (storeState) => storeState.registerationError
  );
  const {
    questionsAnsweredForAll,
    waiveInsureCoverage,
    selectedoptionId,
    disableAll,
    skipProduct,
    notEligibleDependent,
    dependentAnswers,
    eligibilityMessages,
    disableAnswersRadioStatus = false, //DependentInformation,
    showedError = null,
    CoverageSelection,
    IdTheft,
    currentScenario,
  } = useSelector((storeState) => storeState.insuredInfo);

  let { hideContinueBtn, hideBackBtn } = useSelector((storeState) => storeState.stepForm);

  let { email, phone, editEmail, editPhone, emailError, hideVerifyButton, hideVerifyEmailButton } =
    useSelector((storeState) => storeState.registeration);
  const [hideEditButton, setHideEditButton] = useState(false);
  const [showLoader, setShowLoader] = useState(true);
  let { isAPICallInProgress } = useSelector((storeState) => storeState.entities.response);
  const { registerationError } = useSelector((storeState) => storeState);

  useEffect(() => {
    (name === 'UserAccountVerifyEmail.editEmail' ||
      name === 'MultiFactorAuthentication.editPhone') &&
      setHideEditButton(emailError);
  }, [emailError, buttonName]);
  const dispatch = useDispatch();
  let noNeedToDisable =
    currentScenario && !(currentScenario === 'cDefault' || currentScenario === 'cThird');
  let DependentInformation;
  if (currentStep === 'CoverageSelection') DependentInformation = CoverageSelection;
  else if (currentStep === 'IdTheft') DependentInformation = IdTheft;
  else DependentInformation = null;

  const error = () => toast.error('Please enter security code.');
  let disabledVerifyBtn;
  let label;
  let disabledNewBtn;

  if (radioSelectedValue == 'Waive' && name == 'CoverageSelection.continueTableCoverageButton') {
    label = 'Continue to Next product';
    // disabledNewBtn = false;
  }
  if (radioSelectedValueIDTheft == 'Waive' && name == 'IdTheft.continueTableCoverageButton') {
    label = 'Continue to Next product';
    // disabledNewBtn = false;
  }
  if (
    radioSelectedValueLegalCoverage == 'Waive' &&
    name == 'LegalCoverage.continueTableCoverageButton'
  ) {
    label = 'Continue to Next product';
    // disabledNewBtn = false;
  }

  if (radioSelectedValueTravel == 'Waive' && name == 'Travel.continueTableCoverageButton') {
    label = 'Continue to Next product';
    // disabledNewBtn = false;
  }
  let additionalClasses;

  if (radioSelectedValue == 'Waive') {
  }

  // let additionalClasses = (hideElement|| (shouldShowOnYes && !isYesradioDisclosureSelected)) ? 'hideElement' : classNameWrapper;

  if (
    name == 'CoverageSelection.nextProductButton' &&
    !shouldShowOnYes &&
    isYesradioSelected &&
    (radioSelectedValue != 'Waive' || radioSelectedValue != -1)
  ) {
    additionalClasses = ' ';
  }

  //Disable the button
  //   useEffect(() => {
  //   if((radioSelectedValue != 'Waive' && radioSelectedValue !=-1) && name =='continueTableCoverageButton'){
  //     console.log("@@@@@@@@@@@@@")
  //     disabled =true

  //   }
  // },[isYesradioSelected])

  // registerationError.hasError && registerationError.errorCount >= 3 && showAlert()
  let notEligible = false;
  let t;
  let test = [];
  const handleClick = (event) => {
    if (props.parentButtonAction) {
      props.parentButtonAction(event, props.element);
    }
    event.stopPropagation();
    //registerationError.hasError && registerationError.errorCount >= 3 && showAlert()

    /** clear store state on logout */
    if (id === 'logoutNoButton') {
      dispatch(logoutUser());
      dispatch(logoutUserEntity());
      dispatch(logoutUserResponse());
      dispatch(RETRIEVE_USER(false));
      dispatch(RESET_PASSWORD(false));
      http.setUserType('');
    }

    if (buttonGroup) {
      setActivateButton(event.target.id);
    }
    if (props.callback) {
      let index = mulitpleIndex ? mulitpleIndex : 0;
      let id = getValueFromKeyString(result, rest?.element?.callback?.valueFrom, index) || '';
      props.callback(id);
    }
    if (modalName) {
      if (modalPopUp) {
        setShowLoader(true);
        {
          showLoader && <Loader loading={showLoader} />;
        }
        $(`#${modalName}`).modal('toggle');
        $('#video1')?.get(0)?.play();
        if (props && props.formik) {
          props.formik.resetForm();
        }
        // props.formik &&
        //   props.formik.setValues({
        //     [formName]: {
        //       ...props.formik.values[formName],
        //       [`${modalName}Validations`]: true,
        //     },
        // edit: false,
        // ...props.formik.values,
        // }
        // );
      } else {
        if (props.formik && props.formik.values && props.formik.values.hasOwnProperty('edit'))
          delete props.formik.values.edit;
        // setShowLoader(true);
        $(`#${modalName}`).modal('hide');
        props.formik &&
          props.formik.setValues({
            [formName]: {
              ...props.formik.values[formName],
              [`${modalName}Validations`]: false,
            },
            ...props.formik.values,
          });
        props.formik.resetForm();
      }
    }

    /** Reset timer when user click Send Code Button - Registeration */
    if (shouldCallTimer) {
      !emailError && dispatch(COUNT_DOWN({ start: true }));
    } else {
      dispatch(COUNT_DOWN({ start: false }));
    }

    /** Disable/enable submit code button in registeration */
    if (shouldDisableContinue) dispatch(DISABLE_SUBMIT_BUTTON({ disabled: true }));

    /** pop error when security code not entered */
    id === 'submitButton' && !codeIsEntered && error();

    /** Clear old code value when user click Send Code Button - Registeration */
    if (buttonForEmail)
      dispatch(EDIT_EMAIL_VALUE({ editEmail: true, shouldClearInput: false, clearCode: '' }));

    if (buttonForPhone) {
      dispatch(EDIT_PHONE({ editPhone: true, shouldClearInput: false, clearCode: '' }));
      dispatch(DISABLE_ENTER_CODE({ codeIsEntered: false }));
    } else if (registerOrRetrieve) {
      dispatch(DISABLE_CONTINUE_BUTTON({ disabled: false }));
    }

    /** Name should be replaced by flag */
    if (
      name === 'MultiFactorAuthentication.editPhone' ||
      name === 'MFAForgotUsername.continueButton' ||
      name === 'MFAForgotPassword.continueButton'
    ) {
      dispatch(DISABLE_CONTINUE_BUTTON({ disabled: true }));
      dispatch(DISABLE_ENTER_CODE({ codeIsEntered: false }));
      dispatch(DISABLE_PROCESS({ disabled: true }));
    }

    /** Name should be replaced by flag */
    if (
      name === 'UserAccountVerifyEmail.verifyEmail' ||
      name === 'MultiFactorAuthentication.sendCodeBtn' ||
      name === 'MFAForgotPassword.continueButton' ||
      name === 'MFAForgotUsername.continueButton'
    ) {
      dispatch(CLEAR_INPUT({ shouldClearInput: true }));
      dispatch(DISABLE_ENTER_CODE({ codeIsEntered: false }));
      !emailError && dispatch(COUNT_DOWN({ start: true }));
      dispatch(HIDE_ERROR_MESSAGE(false));
      dispatch(HIDE_COL(false));
    }
    if (
      name === 'MFAForgotPassword.tryAnotherMethodButton' ||
      name === 'MFAForgotUsername.tryAnotherMethodButton'
    ) {
      dispatch(CLEAR_INPUT({ shouldClearInput: false }));
    }
    if (name === 'MultiFactorAuthentication.sendCodeBtn') {
      dispatch(DISABLE_ENTER_CODE({ codeIsEntered: false }));
    }
    if (name === 'MultiFactorAuthentication.sendCodeBtn') {
      dispatch(DISABLE_ENTER_CODE({ codeIsEntered: false }));
    }
    if (name === 'MFAForgotPassword.cancelButton' || name === 'MFAForgotUsername.cancelButton') {
      dispatch(DISABLE_ENTER_CODE({ codeIsEntered: false }));
      dispatch(COUNT_DOWN({ start: false }));
      dispatch(HIDE_ERROR_MESSAGE(false));
      dispatch(HIDE_COL(false));
    }
    if (
      name === 'MFAForgotPassword.tryAnotherMethodButton' ||
      name === 'MFAForgotUsername.tryAnotherMethodButton'
    ) {
      dispatch(COUNT_DOWN({ start: false }));
      dispatch(HIDE_ERROR_MESSAGE(true));
      dispatch(HIDE_COL(true));
    }
    name === 'UserAccountVerifyEmail.verifyEmail' &&
      email &&
      !emailError &&
      dispatch(EMAIL_BE_READ_ONLY(true));
    name === 'MultiFactorAuthentication.sendCodeBtn' && phone && dispatch(PHONE_BE_READ_ONLY(true));
    name === 'MFAForgotPassword.continueButton' && dispatch(EMAIL_BE_READ_ONLY(false));
    if (name === 'UserAccountVerifyEmail.verifyEmail' && emailError) dispatch(EMAIL_ERROR(true));
    disabledVerifyBtn = emailError;
    if (name === 'DependentInformation.save') dispatch(HIDE_ROW(false));

    if (name === 'DependentInformation.addDependent') dispatch(HIDE_ROW(false));
    if (name === 'CoverageSelection.continueProductButton' && !noNeedToDisable) {
      let temp = [];
      let ltempLen = DependentInformation?.filter((arr) => arr.questionsAnswers);

      let t = [];
      if (ltempLen?.length > 0)
        for (let i = 0; i < ltempLen.length; i++) {
          t[i] = selectedoptionId.filter(
            (arr) => arr.slice(0, 1) === String(i) && arr.includes('No')
          ); //?

          temp[i] = selectedoptionId.filter(
            (arr) => arr.slice(0, 1) === String(i) && arr.includes('No')
          );
        }

      if (t[0]?.length > 0 || t[1]?.length > 0) {
        shouldControlRadio && dispatch(DISABLE_ANSWERS_RADIO_STATUS({ currentStep: currentStep }));
      }

      if (shouldControlRadio) {
        dispatch(SET_ELIGIBILITY_MESSAGES(temp));
        !showedError &&
          dispatch(SET_DEPENDENT_ELIGIBILITY({ temp: temp, currentStep: currentStep }));
        dispatch(SHOWED_ERROR(true));
      }
    }
    if (name === 'CoverageSelection.editInsuredSectionButton') {
      let test = [];
      let ltempLen = DependentInformation.filter((arr) => arr.questionsAnswers);
      if (ltempLen.length > 0)
        for (let i = 0; i < ltempLen.length; i++) {
          selectedoptionId.filter((arr) =>
            arr.slice(0, 1) === String(i) && arr.includes('No') ? (test[i] = 1) : ''
          );
          let t = selectedoptionId.filter(
            (arr) => arr.slice(0, 1) === String(i) && arr.includes('No')
          );
          let t1 = eligibilityMessages.filter(
            (arr) => arr.slice(0, 1) === String(i) && arr.includes('No')
          );
          t.length > 0 &&
            dispatch(
              ENABLE_ANSWERS_RADIO_STATUS({ index: i, editStatus: true, currentStep: currentStep })
            );
        }
      dispatch(SHOWED_ERROR(false));
    }
    let toggleEdit = false;
    if (name !== 'CoverageSelection.continueProductButton' || noNeedToDisable)
      onClick && onClick(event);
    else {
      toggleEdit = !toggleEdit;
      let ltempLen = DependentInformation?.filter((arr) => arr.questionsAnswers);
      if (ltempLen?.length > 0)
        for (let i = 0; i < ltempLen.length; i++) {
          selectedoptionId.filter((arr) =>
            arr.slice(0, 1) === String(0) && arr.includes('No') ? (test[i] = 1) : ''
          );
          dispatch(SET_EDIT_ANSWERS({ index: i, editStatus: false }));
        }
      dispatch(SET_All_INACTIVE());
      dispatch(SKIP_PRODUCT());

      dispatch(NOT_ELIGIBLE_DEPENDENT());
      showedError && onClick && onClick(event, test.length !== 0);
    }
    dispatch(CHANGE_BUTTON_WIDTH(false))

  };
  const handleMouseEnter = (event) => {
    onMouseEnter && onMouseEnter(event);
  };

  const handleMouseLeave = (event) => {
    onMouseLeave && onMouseLeave(event);
  };

  let classes = 'btn ';
  let buttonId = buttonGroup ? { id: id } : '';
  if (rounded) {
    classes += ' py-2 px-4 moreRounded ';
  }
  if (outline) {
    classes += 'btn-outline-primary primaryOutline ';
  }
  //added this for button as link
  else if (link) {
    classes += 'btn btn-link';
    // classes += 'btn btn-link'
  } else if (iconButton) {
    classes += 'btn ';
    // classes += 'btn btn-link'
  } else if (noBackground) {
    classes += '';
  } else if (!buttonGroup) {
    classes += 'btn-primary primaryBackground ';
  }

  if (disabled) {
    classes += 'disabledButton ';
  }
  classes += className;

  if (result && Object.keys(result).length != 0 && rest?.element?.conditionalRender) {
    let index = mulitpleIndex ? mulitpleIndex : 0;
    let value = getValueFromKeyString(result, rest.element.conditionalRender.valueFrom, index);
    let hide = rest.element.conditionalRender.hide;
    if (value == hide) {
      return null;
    }
  }

  let imgSrc;
  try {
    imgSrc = require(`../../../Assets/Images/${images.filename}`).default;
  } catch (e) {
    imgSrc = '';
  }

  /** Determine if continue button disbaled/not based on input  */
  const disabledSubmitButton =
    name === 'MultiFactorAuthentication.submitButton' && disabledSubmitBtn;
  const disabledContinueButton =
    (name === 'registerationBtn' || name === 'continueBtn') && disableRegisterationProcess;
  const shouldDisableButton =
    disabledVerifyBtn ||
    disabledSubmitButton ||
    disabledContinueButton ||
    (name === 'CoverageSelection.continueProductButton' &&
      !(waiveInsureCoverage || questionsAnsweredForAll)) ||
    (name === 'CoverageSelection.continueTableCoverageButton' &&
      !(
        (policyRadioClicked !== null && coverageRadioClicked !== null) ||
        radioSelectedValue === 'Waive' ||
        !radioSelectedValue == -1
      )) ||
    (name === 'IdTheft.continueTableCoverageButton' && radioSelectedValueIDTheft == -1) ||
    (name === 'LegalCoverage.continueTableCoverageButton' &&
      radioSelectedValueLegalCoverage == -1) ||
      (name==='Travel.continueTableCoverageButton' &&  ( radioSelectedValueTravel==-1) )||
    (name === 'CoverageSelection.continueFormButton' &&
      !(isYesradioDisclosureSelected === true || isYesradioDisclosureSelected == false)) ||
      (name==='Travel.continueFormButton' &&  !((isYesradioDisclosureSelectedTravel===true || isYesradioDisclosureSelectedTravel===false  ))) ||
    (name === 'IdTheft.continueFormButton' &&
      !(
        isYesradioDisclosureSelectedIdTheft === true ||
        isYesradioDisclosureSelectedIdTheft === false
      )) ||
    ((name === 'registerationBtn' || name === 'continueBtn') && disabled);

  let addClasses;
  let adClasses;

  if (name == 'CoverageSelection.continueTableCoverageButton' && radioSelectedValue) {
    additionalClasses = 'hideElement ';
  }
  if (
    name !== 'UserAccountVerifyEmail.editEmail' &&
    name !== 'MultiFactorAuthentication.editPhone' &&
    hideElement
  )
    additionalClasses = ' hideElement ';
  else if (
    name !== 'UserAccountVerifyEmail.editEmail' &&
    name !== 'MultiFactorAuthentication.editPhone' &&
    !hideElement
  )
    additionalClasses = classes;
  if (name === 'UserAccountVerifyEmail.editEmail' && !editEmail && !errorFound)
    addClasses = classes;
  else addClasses = ' hideElement ';
  if (name === 'MultiFactorAuthentication.editPhone' && !editPhone && !errorFound)
    adClasses = classes;
  else {
    adClasses = ' hideElement ';
  }

  /** Customized disable button for registeration, reset password, retrieve userid  */
  let disablesStyle = { color: '#949494', backgroundColor: '#DADADA', borderColor: '#DADADA' };
  let hideVerifyBtn =
    (hideVerifyButton && name === 'UserAccountVerifyEmail.editEmail') ||
    (emailError && name === 'UserAccountVerifyEmail.verifyEmail');
  let hideVerifyEmailBtn = hideVerifyEmailButton && name === 'MultiFactorAuthentication.editPhone';
  return showContent.includes(id) || showContent.length === 0 ? (
    <>
      <Styles />
      {/* <div className={((shouldShowOnYes && !isYesradioSelected) || (radioSelectedValue!='Waive' || radioSelectedValue != -1) )? 'hideElement ' + additionalClasses : 'floatingLabel  '+ additionalClasses} hidden={hidden}> */}
      <button
        {...buttonId}
        style={
          !noNeedToDisable
            ? !shouldDisableButton
              ? (config && config.style) || {}
              : disablesStyle
            : {}
        }
        name={name || id}
        // id ={id}
        buttonPurpose={buttonPurpose}
        buttonName={buttonName}
        type="button"
        className={
          name !== 'MultiFactorAuthentication.editPhone'
            ? additionalClasses || addClasses
            : adClasses
        }
        disabled={
          !noNeedToDisable && buttonPurpose
            ? false
            : !continueBtnSpecial
            ? loading || disabled
            : loading ||
              disabled ||
              disabledNewBtn ||
              disabledVerifyBtn ||
              disabledSubmitButton ||
              disabledContinueButton
        }
        onClick={loading || stpClick ? undefined : handleClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        hidden={
          hideVerifyBtn ||
          hideVerifyEmailBtn ||
          hideEditButton ||
          hidden ||
          (disableAnswersRadioStatus !== true && hideButton)
        }
        {...rest}
      >
        {/* // hidden={hideVerifyBtn || hideVerifyEmailBtn || hideEditButton || hidden }
      //  hidden={hideVerifyBtn || hideVerifyEmailBtn || hideEditButton || hidden || (disableAnswersRadioStatus!== true && hideButton)}
        //  hidden={hideVerifyBtn || hideVerifyEmailBtn ||  hidden|| (disableAnswersRadioStatus!== true && hideButton) }

         
        // hidden={hideVerifyBtn || hideVerifyEmailBtn || hideEditButton || hidden || (disableAnswersRadioStatus!== true && hideButton)}
        // hidden={hideVerifyBtn || hideVerifyEmailBtn || hideEditButton || hidden || 
        //   (((testAnswers[0] && testAnswers[0].length!==0) ||( testAnswers[1] && testAnswers[1].length!==0))  && hideButton)}

          // (((test[0] && test[0].length > 0) || (test[0] && test[1].length > 0))  && hideButton)}

        // hidden={test || hidden}
        // hidden={hidden}
        // {...rest}
      // > */}
        {/* {icon && <Icon icon={['fas', 'plus']} />} */}
        {icon && <Icon icon={icon} />}

        {/** Render image on edit/verify email/mobile - Registeration */}
        {(buttonForEmail || buttonForPhone) && (
          <img src={imgSrc} className={'img-fluid '} alt="img" />
        )}
        {label ? label : content || children}
      </button>
      {/* </div> */}
      {/* {
          showLoader && <Loader loading={showLoader} />
        } */}
    </>
  ) : null;
};
Button.propTypes = {
  id: PropTypes.string,
  name: PropTypes.string,
  buttonGroup: PropTypes.bool,
  hidden: PropTypes.bool,
  onClick: PropTypes.func,
  onMouseEnter: PropTypes.func,
  onMouseLeave: PropTypes.func,
  setActivateButton: PropTypes.func,
  className: PropTypes.string,
  children: PropTypes.any,
  loading: PropTypes.bool,
  disabled: PropTypes.bool,
  content: PropTypes.any,
  showContent: PropTypes.array,
};
Button.defaultProps = {
  disabled: false,
  outline: false,
  rounded: false,
  className: '',
  showContent: [],
};

export default Button;
