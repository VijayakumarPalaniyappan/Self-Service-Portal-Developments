
import React, { useState, useEffect, useRef } from 'react';
import Icon from '../Icon';
import PropTypes from 'prop-types';
import Tile from '../Tile';
import FormatHelper from '../../Utils/Helper/FormatHelper';
import StrengthMeter from '../../Utils/Helper/StrengthMeter';
import './styles.css';
import { useDispatch, useSelector } from 'react-redux';
import {
  ADD_EMAIL,
  ADD_PHONE,
  EDIT_EMAIL,
  EDIT_PHONE,
  CODE_VALUE,
  CLEAR_INPUT,
  EMAIL_ERROR,
  EDIT_ELEMENT_ERROR,
  HIDE_VERIFY_BUTTON,
  HIDE_VERIFY_EMAIL_BUTTON,
} from '../../../Store/Slices/Registeration';
import { HAS_ERROR } from '../../../Store/Slices/RegisterationError';
import {
  DISABLE_SUBMIT_BUTTON,
  DISABLE_ENTER_CODE,
  DISABLE_PROCESS,
} from '../../../Store/Slices/DisableButton';
import Image from '../Image';
import Button from '../Button';
import { STORE_CITY, STORE_LINE1, STORE_LINE2, STORE_ZIP_CODE } from '../../../Store/Slices/HideShowRow';

const Input = (props) => {
  const {
    id,
    nId,
    name,
    label,
    value,
    defaultValue,
    onChange,
    onBlur,
    className,
    classNameWrapper,
    hidden,
    hideElement,
    requiredValidation,
    errorFound,
    placeholder,
    element,
    type,
    disabled,
    formik,
    payload,
    tile,
    tileInfo,
    content,
    format,
    shouldBeReadOnly,
    icons,
    shouldTriggerError,
    shouldClearOnReset,
    specialIconLayout,
    style,
    imageAfter,
    elementsAfter,
    shouldShowOnYes,
    disableFutureDates = false,
    manualDate = true,
  } = props;
  const dispatch = useDispatch();
  let {
    email,
    phone,
    editEmail,
    editPhone,
    shouldClearInput,
    codeValue,
    emailBeReadOnly,
    phoneBeReadOnly,
    emailError,
    elementHasError,
    elementToCheck,
  } = useSelector((storeState) => storeState.registeration);
  const { hideRow,isYesradioSelected} = useSelector((storeState) => storeState.registerationError);

  const policyRadioChecked =useSelector((storeState) => storeState.registerationError.policyRadioClicked);
  const coverageRadioChecked =useSelector((storeState) => storeState.registerationError.coverageRadioClicked);
  const {
    hideEl,
    dependentAddress,
    hideFields,
  } = useSelector((storeState) => storeState.hideShowRow);
  // const radioSelectedValue = useSelector(
  //   (storeState) => storeState?.employeeProfile?.radioSelectedValue
  // );
  let tempVal;
  tempVal = codeValue || value;

  const clear = shouldClearInput === true;
  let required =
    element?.validations?.string?.required ||
    element?.validations?.string?.validationRequiredOnTrue;

  const { layout } = content || {};
  const [focus, setFocused] = useState(false);
  /** Strength Meter, Formatted Phone Number variables - By Nisreen-2022 */
  const [passwordBarStyle, setPasswordBarStyle] = useState({});
  const [passwordStrength, setPasswordStrength] = useState('');
  const [formattedPhoneNumber, setformattedPhoneNumber] = useState('');
  const [isEdit, setIsEdit] = useState(false);
  const [emailReadOnly, setEmailReadOnly] = useState(false);
  const [phoneReadOnly, setPhoneReadOnly] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [inputrEADoNLY, setInputReadOnly] = useState('');
  const [payloadArray, setPayloadArray] = useState('');
  const [formattedSSN, setformattedSSN] = useState('');
  /** Flag for edit operation */
  let delOrBackspace;

  /** Create Helper instances */
  const formatHelper = new FormatHelper();
  const strengthMeter = new StrengthMeter();
  /** Set initial focus based on defaultValue */
  useEffect(() => {
    if (defaultValue) {
      onChange &&
        onChange({
          target: {
            name: name || id,
            value: defaultValue,
          },
        });
    }
  }, [defaultValue]);

  useEffect(() => {
    if (element.currentDate && !value) {
      onChange &&
        onChange({
          target: {
            name: name || id,
            value: new Date().toISOString().slice(0, 10),
          },
        });
    }
  }, [element.currentDate]);

  //Get the count of displaying products
  const productListArrayValues = useSelector((storeState) => storeState?.process);

  useEffect(() => {
    if (element.payload) {
      element.value[0] = { productListArrayValues };
    }
  }, [productListArrayValues]);

  

  useEffect(() => {
    if (value) {
      setFocused(value != null);
    }
  }, [value]);

  /** Clear code input for Registeration*/
  useEffect(() => {
    shouldClearInput && setInputVal('');
  }, [shouldClearInput]);

  //  useEffect(() => {
  //   if (hideEl && id === 'DependentInformation.dependentAddressLine1' ) {
  //     dispatch(STORE_LINE1(value));
  //  console.log('ispatch(STORE_LINE1(value))')
  //  console.log(value)

  //   } else if (hideEl && id === 'DependentInformation.dependentAddressLine2') {
  //     dispatch(STORE_LINE2(value));
   
  //   } else if (hideEl && id === 'DependentInformation.dependentCity') {
  //     dispatch(STORE_CITY(value));
   
  //   } else if (hideEl && id === 'DependentInformation.dependentZipCode') {
  //     dispatch(STORE_ZIP_CODE(value));
 
  //   }
  // }, [hideEl]);
  const handleFocus = () => {
    setFocused(true);
  };
  let shouldLimitMobileLength = props.format === 'phoneNumber' || 
                                props.name === 'EmployeeProfile.personalPhone' ;
                              
  let shouldLimitSSNLength = props.name === 'EmployeeValidationForgotUserID.SSN' || 
                            props.name === 'EmployeeValidation.SSN' || 
                            props.name==='DependentInformation.SSN' ;                              
  /** Capture delete(46)/backspace(8) keys */
  const handleKeyDown = (event) => {
    if (props.format === 'phoneNumber' || 
    props.name === 'EmployeeProfile.personalPhone' ||
    props.name === 'EmployeeValidationForgotUserID.SSN' || 
    props.name === 'EmployeeValidation.SSN' || 
    props.name==='DependentInformation.SSN'
    ) {
      delOrBackspace = formatHelper.isDeleteOrBackspace(event);
    }
  };
  const handleChange = (event) => {
    event.preventDefault();
    onChange && onChange(event);
// if (name==="DependentInformation.dependentFirstName" ) formik.setFieldTouched('DependentInformation.dependentFirstName');

    props.parentInputAction && props.parentInputAction(event, formik.values);

    /** if input is for  password then call password strength meter function */
    if (props.passwordStrengthBar) {
      //strengthMeter.handlePassword(event.target.value);
      let verifiedList = strengthMeter.handlePassword(event.target.value);
      setPasswordBarStyle(strengthMeter.getBarColor(verifiedList, content));
      setPasswordStrength(strengthMeter.getPasswordStrength(verifiedList));
    }
    /** if input is for  mobile number then call phone formatter function */
    // if (props.name == 'MultiFactorAuthentication.mobileNumber')
    if (
      (props.format === 'phoneNumber' || props.name === 'EmployeeProfile.personalPhone') &&
      event.target.value.length <= 14
    ) {
      //dispatch(DISABLE_PROCESS({ disabled: false })); commented by Nisreen 02-01-23

      let caret = event.target.selectionStart;
      let shouldCursorJump;
      // setformattedPhoneNumber(formatHelper.getFormatPhoneNumber(event.target.value));

      const element = event.target;
      window.requestAnimationFrame(() => {
        shouldCursorJump = formatHelper.shouldCursorJump(isEdit, event)
      //   /**Determine if cursor need to jump/not if delete/backspace pressed*/
        if(!delOrBackspace) {
          /** 1(234)567 8910 => handle 234 */
          if(formatHelper.handleMobileSecondGroup(event,shouldCursorJump ) )
          {
            element.selectionStart = caret ;
            element.selectionEnd   = caret ;
          };

      //     /** 1(234)567 8910 => handle 567 */
          if(formatHelper.handleMobileThirdGroup(event,shouldCursorJump ) )
          {
             element.selectionStart = caret  + 3;
             element.selectionEnd   = caret + 3
          };
        }
        else
        {
          element.selectionStart = caret;
          element.selectionEnd   = caret;
        }
      });
      setformattedPhoneNumber(formatHelper.getFormatPhoneNumber(event.target.value));
      //formatHelper.controlCursorForMobile(event, delOrBackspace, isEdit)
      /**Use window animation frame to control cursor position not needed right now, keep for future  */
      // window.requestAnimationFrame(() => {
      //   shouldCursorJump = formatHelper.shouldCursorJump(isEdit, event)
      //   /**Determine if cursor need to jump/not if delete/backspace pressed*/
      //   if(!delOrBackspace) {
      //     /** 1(234)567 8910 => handle 234 */
      //     if(formatHelper.handleMobileSecondGroup(event,shouldCursorJump ) )
      //     {
      //       element.selectionStart = caret ;
      //       element.selectionEnd   = caret ;
      //     };

      //     /** 1(234)567 8910 => handle 567 */
      //     if(formatHelper.handleMobileThirdGroup(event,shouldCursorJump ) )
      //     {
      //        element.selectionStart = caret  + 3;
      //        element.selectionEnd   = caret + 3
      //     };
      //   }
      //   else
      //   {
      //     element.selectionStart = caret;
      //     element.selectionEnd   = caret;
      //   }
      // });
    }


    if (( props.name === 'EmployeeValidationForgotUserID.SSN' || 
          props.name === 'EmployeeValidation.SSN' || 
          props.name==='DependentInformation.SSN')  &&
    event.target.value.length <= 11) {
     let caret = event.target.selectionStart;
     let shouldCursorJump;
     setformattedSSN(formatHelper.getFormatSSN(event.target.value));
     const element = event.target;
     window.requestAnimationFrame(() => {
       shouldCursorJump = formatHelper.shouldCursorJumpSSN(isEdit, event)
     //   /**Determine if cursor need to jump/not if delete/backspace pressed*/
       if(!delOrBackspace) {
         /** 1(234)567 8910 => handle 234 */
         if(formatHelper.handleSSNSecondGroup(event,shouldCursorJump ) )
         {
           element.selectionStart = caret ;
           element.selectionEnd   = caret ;
         };

     //     /** 1(234)567 8910 => handle 567 */
         if(formatHelper.handleSSNThirdGroup(event,shouldCursorJump ) )
         {
            element.selectionStart = caret  + 3;
            element.selectionEnd   = caret + 3
         };
       }
       else
       {
         element.selectionStart = caret;
         element.selectionEnd   = caret;
       }
     });
   }
    /** Disable/enable submit code button in registeration */

    /** Name should be replaced by flag */
    if (
      (name === 'MultiFactorAuthentication.securityCode' ||
        name === 'UserAccountVerifyEmail.securityCode' ||
        name === 'MFAForgotUsername.securityCode' ||
        name === 'MFAForgotPassword.securityCode') &&
      event.target.value.length === 6
    ) {
      dispatch(DISABLE_SUBMIT_BUTTON({ disabled: false }));
      dispatch(DISABLE_ENTER_CODE({ codeIsEntered: true }));
      dispatch(DISABLE_PROCESS({ disabled: false }));
    }

    //     /** Name should be replaced by flag */
    if (
      (name === 'MultiFactorAuthentication.securityCode' ||
        name === 'UserAccountVerifyEmail.securityCode' ||
        name === 'MFAForgotUsername.securityCode' ||
        name === 'MFAForgotPassword.securityCode') &&
      event.target.value.length !== 6
    ) {
      dispatch(DISABLE_SUBMIT_BUTTON({ disabled: true }));
      dispatch(DISABLE_ENTER_CODE({ codeIsEntered: false }));
      dispatch(DISABLE_PROCESS({ disabled: true }));
    }

    /** accept new security code after reset input */
    /** Id should be replaced by flag */
    if (
      id === 'MultiFactorAuthentication.securityCode' ||
      id === 'UserAccountVerifyEmail.securityCode' ||
      id === 'MFAForgotUsername.securityCode' ||
      id === 'MFAForgotPassword.securityCode'
    )
      setInputVal(event.target.value);

     
  };

  const handleBlur = (event) => {
    event.preventDefault();
//  if (name==="DependentInformation.dependentFirstName" ) formik.setFieldTouched('DependentInformation.dependentFirstName');
// if (name==="DependentInformation.dependentFirstName" ) formik.handleBlur(event);

    props.parentInputBlurAction &&
      element.apiCallOnBlur &&
      props.parentInputBlurAction(event, formik.values, formik);
    if (!props.value) setFocused(false);
    onBlur && onBlur(event);
    /** track if input should be read-only */
    if (name === 'UserAccountVerifyEmail.email') {
      dispatch(EDIT_EMAIL({ editEmail: false, email: event.target.value }));

      setEmailReadOnly(true);
    }
    if (shouldBeReadOnly && name === 'MultiFactorAuthentication.mobileNumber') {
      dispatch(EDIT_PHONE({ editPhone: false }));

      dispatch(ADD_PHONE(event.target.value));
      setPhoneReadOnly(true);
    }
    (id === 'UserAccountVerifyEmail.securityCode' ||
      id === 'MultiFactorAuthentication.securityCode') &&
      dispatch(CLEAR_INPUT({ shouldClearInput: false }));
    if (name === 'UserAccountVerifyEmail.email' && errorFound) {
      dispatch(EMAIL_ERROR(true));
    } else {
      dispatch(EMAIL_ERROR(false));
    }
    // formik.setTouched({ "DependentInformation.dependentFirstName": true });  
  };

  if (email && !editEmail && !emailError && name === 'UserAccountVerifyEmail.email')
    dispatch(HIDE_VERIFY_BUTTON(false));
  else if (phone && !editPhone && name === 'MultiFactorAuthentication.mobileNumber')
    dispatch(HIDE_VERIFY_EMAIL_BUTTON(false));
  let classes = disabled ? `elementDisabled ${className}` : className;
  let additionalClasses = hideElement ? 'hideElement' : classNameWrapper;
  let ivalidIn = errorFound ? '#F44336' : '';

  let imgSrc;
  if (imageAfter)
    try {
      imgSrc = require(`../../../Assets/Images/${imageAfter.imageElement.image}`).default;
    } catch (e) {
      imgSrc = '';
    }
    const radioSelectedValue = useSelector(
      (storeState) => storeState?.employeeProfile?.radioSelectedValue
    ); 
    //MOVED TO TOP - line 93 BY NISREEN

   
  const maxDate = disableFutureDates ? new Date().toISOString().slice(0, 10) : '';
  return (
    <>
    {/* (shouldShowOnYes && (radioSelectedValue=='Waive' || radioSelectedValue == -1) ) */}
  {/* <div className={(shouldShowOnYes && !isYesradioSelected) ? 'hideElement ' : 'floatingLabel  ' + additionalClasses } hidden={hidden}> */}
  {/* <div className={((shouldShowOnYes && !isYesradioSelected) || (radioSelectedValue=='Waive' || radioSelectedValue == -1) )? 'hideElement ' + additionalClasses : 'floatingLabel  '+ additionalClasses} hidden={hidden}> */}
  {/* <div className={((shouldShowOnYes && !isYesradioSelected) || (radioSelectedValue=='Waive' || radioSelectedValue == -1) )? 'hideElement ' : ''} hidden={hidden}> */}
  {/* <div className={shouldShowOnYes? (( !isYesradioSelected) || !coverageRadioChecked || !coverageRadioChecked|| ((radioSelectedValue=='Waive' || radioSelectedValue == -1) ))?'hideElement ' + additionalClasses :'floatingLabel '+ additionalClasses: '' } hidden={hidden}> */}
  <div className={shouldShowOnYes?  (!(coverageRadioChecked || policyRadioChecked) || ((radioSelectedValue=='Waive' || radioSelectedValue == -1)))  ?'hideElement ' + additionalClasses :'floatingLabel '+ additionalClasses: '' } hidden={hidden}>

    {hideEl &&
      (
        (id === 'DependentInformation.dependentAddressLine1' && dependentAddress.line1)||
        (id === 'DependentInformation.dependentAddressLine2') ||
        (id === 'DependentInformation.dependentCity'  && dependentAddress.city) ||
        (id === 'DependentInformation.dependentZipCode'  && dependentAddress.zipCode)
        ) ? (
        <div className="readOnlyClass">
          {id === 'DependentInformation.dependentAddressLine1' ? 
          (
            <>
              <div className=" col-12 col-md-auto px-0 ">
                <span>{dependentAddress.line1} </span>{' '}
              </div>
              <div className=" col-12 col-md-auto px-0 ">
                <span>{dependentAddress.line2} </span>
              </div>
              <div className=" col-12 col-md-auto px-0 ">
                <span>
                  {dependentAddress.city}
                  {'  '}
                  {dependentAddress.state} {dependentAddress.zipCode}
                </span>{' '}
              </div>{' '}
              <br />
            </>
          ) : (
            <span></span>
          )}
        </div>
      ) : ( 
      <div className={'floatingLabel  ' + additionalClasses} hidden={hidden}>
        {label}
        {/* {(required || requiredValidation) && label && <span>*</span>} */}
        {required && label && <span> *</span>}
        {/*formik.values[`UserAccount`]?.verified && (
        <span className="tileStyle">
          <Tile
            style={tileInfo?.config?.style}
            value={tileInfo?.value}
            config={tileInfo?.config}
            hidden={tileInfo?.hidden}
          ></Tile>
        </span>
      )*/}
        {/* { name !== 'UserAccountVerifyEmail.email' ? */}
        {/**  normal input */}
        {!shouldBeReadOnly ? (
          <div style={style}>
            <input
              id={id || name}
              name={name || id}
              onChange={handleChange}
              type={type}
              max={maxDate}
              onBlur={handleBlur}
              // value={!shouldClearOnReset ? formattedPhoneNumber || value : inputVal}
              value={!shouldClearOnReset ? formattedPhoneNumber || formattedSSN || value : inputVal}
              required={required || requiredValidation}
              disabled={disabled}
              placeholder={placeholder}
              className={
                (value && requiredValidation) || !requiredValidation
                  ? 'w-100  ' + classes
                  : 'w-100 required  ' + classes
              }
              data-testid={id}
              style={{ borderColor: ivalidIn }}
              onKeyDown={!manualDate ? (e) => e.preventDefault() : handleKeyDown}
              maxLength={shouldLimitMobileLength ? 14 : shouldLimitSSNLength ? 11 : ''}

            />
          </div>
        ) : (
          <>
            {/**  read only for email */}
            {(email &&
              !editEmail &&
              !emailError &&
              name === 'UserAccountVerifyEmail.email' &&
              !errorFound) ||
            (email &&
              !editEmail &&
              name === 'UserAccountVerifyEmail.email' &&
              emailBeReadOnly &&
              !emailError &&
              !errorFound) ? (
              <div className="readOnlyClass">{email}</div>
            ) : (phone &&
                !editPhone &&
                name === 'MultiFactorAuthentication.mobileNumber' &&
                !errorFound) ||
              (phone &&
                !editPhone &&
                name === 'MultiFactorAuthentication.mobileNumber' &&
                phoneBeReadOnly &&
                !errorFound) ? (
              <div className="readOnlyClass">{phone}</div>
            ) : (
              <input
                id={id || name}
                name={name || id}
                onChange={handleChange}
                type={type}
                onBlur={handleBlur}
                onFocus={handleFocus}
                // value={!shouldClearOnReset ? formattedPhoneNumber || value : inputVal}
                value={!shouldClearOnReset ? formattedPhoneNumber || formattedSSN || value : inputVal}
                required={required || requiredValidation}
                disabled={disabled}
                placeholder={placeholder}
                className={
                  (value && requiredValidation) || !requiredValidation
                    ? 'w-100  ' + classes
                    : 'w-100 required ' + classes
                }
                data-testid={id}
                style={{ borderColor: ivalidIn }}
                onKeyDown={handleKeyDown}
                maxLength={shouldLimitMobileLength ? 14 : shouldLimitSSNLength ? 11 : ''}
              />
            )}
          </>
        )}
        {/** render password strength meter for  input password only */}
        {props.type === 'password' && (
          <>
            <div className={layout?.passwordBarStyle?.progressClasses?.rowWrapper}>
              <div
                className={layout?.passwordBarStyle?.progressClasses?.colWrapper}
                style={{ width: '100%', backgroundColor: 'white' }}
              >
                <div className="row mr-0 pr-0 my-1 w-100 ">
                  <div
                    className="col-1  mr-1 mt-1"
                    role="progressbar"
                    style={{
                      backgroundColor: passwordBarStyle?.barColors?.firstBarColor,
                      height: layout?.passwordBarStyle?.height,
                    }}
                  ></div>
                  <div
                    className="col-1  mr-1 mt-1"
                    role="progressbar"
                    style={{
                      backgroundColor: passwordBarStyle?.barColors?.secondBarColor,
                      height: layout?.passwordBarStyle?.height,
                    }}
                  ></div>
                  <div
                    className="col-1  mr-1 mt-1"
                    role="progressbar"
                    style={{
                      backgroundColor: passwordBarStyle?.barColors?.thirdBarColor,
                      height: layout?.passwordBarStyle?.height,
                    }}
                  ></div>
                  <div
                    className="col-1  mr-1 mt-1"
                    role="progressbar"
                    style={{
                      backgroundColor: passwordBarStyle?.barColors?.fourthBarColor,
                      height: layout?.passwordBarStyle?.height,
                    }}
                  ></div>
                  <div
                    className="col-2  mr-0 pr-0 ml-auto mt-1 py-0 "
                    style={{
                      color: passwordBarStyle?.barColors?.firstBarColor,
                      float: 'right',
                      fontSize: '8pt',
                      height: layout?.passwordBarStyle?.messageHeight,
                      paddingLeft: passwordStrength === 'Medium' ? '0.25rem' : 'auto',
                    }}
                  >
                    {passwordStrength}
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
        {label && (
          <label className={focus || props.type === 'date' ? 'isFocused' : ''} htmlFor={name || id}>
            {/* {label} */}
          </label>
        )}
        {props.type === 'date' && (
          <Icon
            icon={['far', 'calendar-alt']}
            className={specialIconLayout ? 'specialCalendarIcon' : 'calendarIcon'}
          />
        )}{' '}
        {/* {props.type === 'password' && <Icon icon={['far', 'calendar-alt']} className="calendarIcon" />} */}
      </div>
      )}
      </div>
    </>
  );
};
Input.propTypes = {
  id: PropTypes.string,
  name: PropTypes.string,
  label: PropTypes.string,
  value: PropTypes.any,
  onChange: PropTypes.func,
  onBlur: PropTypes.func,
  className: PropTypes.string,
  type: PropTypes.string,
  hideElement: PropTypes.string,
  hidden: PropTypes.bool,
  required: PropTypes.bool,
  defaultValue: PropTypes.string,
  placeholder: PropTypes.string,
  tile: PropTypes.bool,
};
Input.defaultProps = {
  value: '',
  hidden: false,
  className: '',
  classNameWrapper: '',
  type: 'text',
  required: false,
  defaultValue: null,
};

export default Input;
