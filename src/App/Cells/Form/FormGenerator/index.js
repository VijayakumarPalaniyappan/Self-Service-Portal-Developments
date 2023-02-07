import React, { useState, useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import StepperNavigation from '../StepperNavigation';
import FormSelector from '../FormSelector';
import useFormProgress from './UseFormProgress';
import formService from '../../../../Common/Services/FormService';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { validationTriggered } from '../../../../Store/Slices/Entities/response/index';
import moment from 'moment';
import './styles.css';
import Modal from '../../../Molecules/Modal';
import { reduxConstants } from '../../../../Common/Constants/index';
import { getElements } from '../../../../Store/Slices/Entities/response/index';
import { APIRequestParallel } from '../../../../Store/Slices/Entities/response/index';
import get from 'lodash';
import SectionHeader from '../../../Molecules/SectionHeader';
import Image from '../../../Atoms/Image';
import errorFile from '../../../../Assets/Images/iconError.svg';
import ModalContainer from '../../../Molecules/ModalContainer';
import { useHistory } from 'react-router-dom';
import { HIDE_CONTINUE_BUTTON, HIDE_BACK_BUTTON } from '../../../../Store/Slices/StepForm';

import { SHOW_ALERT, LOCK_CONTINUE_BUTTON } from '../../../../Store/Slices/RegisterationError';
import { SET_EMPLOYEE_PROFILE } from '../../../../Store/Slices/EmployeeProfile';

const FormGenerator = (props) => {
  //const count = useSelector((state) => state.counter.count);
  const {
    layoutData = {},
    deleteRecord = () => {},
    editRecord = () => {},
    onCloseModal = () => {},
    showContent = [],
    displayContent = {},
    modalTitle = '',
  } = props;
  const { mulitpleFormValidation } = useSelector((storeState) => storeState.entities.response);
  let history = useHistory();

  const dispatch = useDispatch();
  let { isAPICallInProgress } = useSelector((storeState) => storeState.entities.response);
  const { registerationError } = useSelector((storeState) => storeState);

  const [skipAndGo, setSkipAndGo] = useState([]);
  let [skipSteps, setSkipSteps] = useState([]);
  const { isSubmitLoading } = useSelector((storeState) => storeState.entities.response);
  const { data: userAuthData, clientId: selectedClientId } = useSelector((storeState) => storeState.auth.userAuth);

  // setTest(authData.data)
  const [currentStep, goForward, goBack, goBackStep, checkStatus, cancel] = useFormProgress();
  let loggedUserEntity =
    useSelector((store) => eval(reduxConstants.GetLoggedUserLegalEntity.apiPath)) || {};

  let [content, setLayoutContent] = useState(props.content);
  const { layout = {} } = content || {};
  const [contentData, SetContentData] = useState({
    formData: {},
    steps: {},
    stepsList: {},
    stepKeys: [],
    goForward,
    goBack,
    cancel,
    goBackStep,
    checkStatus,
    formsList: {},
    loadingCheck: false,
    isStepFormSubmitted: false,
    isSearchForm: false,
    innerFormContent: {},
    style: {},
  });
  const { loadingCheck } = contentData;
  const [maxLength, setMaxLength] = useState();
  const [data, setData] = useState();
  // const [k, setk] = useState(false);
  useEffect(() => {
    setLayoutContent(props.content);
  }, [props.content]);

  useEffect(() => {
    let tempStepKeys = [];
    let isSearch = false;
    for (let key in content.forms) {
      //replace as DynamicComponent for individual loading
      // if(!content.forms[key].skipStep)
      tempStepKeys = [...tempStepKeys, key];
      let displayMode = (content.forms[key] && content.forms[key].displayMode) || '';
      SetContentData((prevContentData) => {
        if (content.layout && content.layout.formType && content.layout.formType === 'searchForm') {
          isSearch = true;
        }
        return {
          ...prevContentData,
          formData: { ...prevContentData.formData, [key]: {} },
          stepKeys: [...tempStepKeys],
          displayMode: { ...prevContentData.displayMode, [key]: displayMode },
          isSearchForm: { isSearch },
        };
      });
    }
  }, [content.forms, content.layout]);

  useEffect(() => {
    /* use effect to get forms which contains element properties */
    const callForms = async () => {
      await getForms();
    };
    callForms();
  }, [content.forms]);

  const defaultTypeValues = { bool: false, string: '' };
  const getKeyValuePairs = (elements) => {
    /* function to get keyValuePairs forom elements */
    let nameValuePairs = {};
    let nameValidationPairs = {};
    for (let elementRows in elements) {
      for (let elementCols in elements[elementRows]) {
        const element = elements[elementRows][elementCols];
        const { name, value, valueType, validations } = element;
        nameValuePairs = {
          ...nameValuePairs,
          [name]: value ? value : valueType ? defaultTypeValues[valueType] : '',
        };
        nameValidationPairs = { ...nameValidationPairs, [name]: validations };
      }
    }
    return { nameValuePairs, nameValidationPairs };
  };

  const updateFormData = (formName, key, updatedValue, isDelete = false) => {
    /* function to update formData */
    SetContentData((prevContentData) => {
      let prevFormData = { ...prevContentData.formData };
      let selectedForm = { ...prevFormData[formName] };
      if (isDelete) {
        delete selectedForm[key];
      } else {
        selectedForm = { ...selectedForm, [key]: updatedValue };
      }
      prevFormData = {
        ...prevFormData,
        [formName]: selectedForm,
      };

      return {
        ...prevContentData,
        formData: prevFormData,
      };
    });
  };

  const dataFromRedux = useSelector((storeState) => storeState?.auth?.loggedUserEntity?.data);

  //Client Id to send ad payload for getForms
  let clientId = useSelector(
    (storeState) =>
      storeState?.auth?.loggedUserEntity?.data?.personDetails?._Result[0]?.legalEntity?.identifier
        ?.internalClientId
  );

  const getForms = async (formName) => {
    /* function to get forms from node using formData */
    let forms = {};
    let innerForm = {};
    let index = -1;
    let tempSkipSteps = [];
    for (let itemKey in content.forms) {
      index++;
      if (content.forms[itemKey].skipStep) {
        tempSkipSteps.push(index);
      }

      if (content.forms[itemKey] && content.forms[itemKey] && content.forms[itemKey].innerForm) {
        let innerFormInfo = require(`../../../Layout/Employer/${content.forms[itemKey].path}/Content/en.json`);
        let newInnerFormContent = { [itemKey]: { ...innerFormInfo } };
        innerForm = { ...innerForm, ...newInnerFormContent };

        for (let innerItemKey in innerFormInfo.forms) {
          forms = await dispatch(
            getElements(
              innerItemKey,
              forms,
              (innerFormInfo.layout && innerFormInfo.layout.formLayoutType) || '',
              SetContentData,
              itemKey,
              props.currentLanguage,
              '',
              clientId
            )
          );
        }
      } else {
        forms = await dispatch(
          getElements(
            content.forms[itemKey].formName || itemKey,
            forms,
            (content.layout && content.layout.formLayoutType) || '',
            SetContentData,
            '',
            props.currentLanguage,
            '',
            clientId
          )
        );
        if (content.forms[itemKey].formName) {
          forms[itemKey] = { ...forms[content.forms[itemKey].formName] };
        }
      }
    }
    setSkipSteps(tempSkipSteps);
    for (let itemKey in content.forms) {
      if (forms && forms[itemKey]) {
        for (let elementRow in forms[itemKey].elements) {
          for (let elementCol in forms[itemKey].elements[elementRow]) {
            if (forms[itemKey].elements[elementRow][elementCol].value) {
              SetContentData((prevContentData) => {
                let tempContentFormData = { ...prevContentData.formData };
                tempContentFormData[itemKey] = {
                  ...tempContentFormData[itemKey],
                  [forms[itemKey].elements[elementRow][elementCol].name]:
                    forms[itemKey].elements[elementRow][elementCol].value,
                };
                return {
                  ...prevContentData,
                  formData: {
                    ...prevContentData.formData,
                    ...tempContentFormData,
                  },
                };
              });
            }
          }
        }
        // Code to add elements from modals
        if (forms[itemKey].modals) {
          forms[itemKey].modals.forEach((modal, indexModal) => {
            modal.modalElements.forEach((modalElement, indexModalElement) => {
              for (let elementModalRow in modalElement) {
                for (let elementModalCol in modalElement[elementModalRow]) {
                  if (modalElement[elementModalRow][elementModalCol].value) {
                    SetContentData((prevContentData) => {
                      let tempContentFormData = { ...prevContentData.formData };
                      tempContentFormData[itemKey] = {
                        ...tempContentFormData[itemKey],
                        [modalElement[elementModalRow][elementModalCol].name]:
                          modalElement[elementModalRow][elementModalCol].value,
                      };
                      return {
                        ...prevContentData,
                        formData: {
                          ...prevContentData.formData,
                          ...tempContentFormData,
                        },
                      };
                    });
                  }
                }
              }
            });
          });
        }
      }
    }
    SetContentData((prevContentData) => ({
      ...prevContentData,
      formsList: { ...forms },
      innerFormContent: { ...innerForm },
    }));
  };

  let [eee, SetEee] = useState({});

  useEffect(() => {
    /* use effect to form yupper and other formik name pair */
    const updateEee = () => {
      for (let itemKey in contentData.stepKeys) {
        let currentStep = contentData.stepKeys[itemKey];
        if (
          Object.keys(contentData.formsList).length > 0 &&
          currentStep &&
          ((content.forms && content.forms[currentStep] && content.forms[currentStep].innerForm) ||
            currentStep.includes('AddInsured'))
        ) {
          let lnyepper = {};
          let lnValuePair = {};
          let lnValidationPair = {};
          Object.keys(contentData.formsList[currentStep]).forEach((innerForm) => {
            let elements = contentData.formsList[currentStep][innerForm]
              ? contentData.formsList[currentStep][innerForm].elements
              : null;
            let isMultiple = contentData.formsList[currentStep][innerForm]
              ? contentData.formsList[currentStep][innerForm].isMultiple
              : false;
            let tempVals = getKeyValuePairs(elements)['nameValuePairs'];
            let tempValidations = getKeyValuePairs(elements)['nameValidationPairs'];
            let tempYup = {};

            //loops through each element
            for (let indElement in tempValidations) {
              // loops through the validation type: string, number, date, array
              for (let validationType in tempValidations[indElement]) {
                let indYupper = Yup[validationType]();

                // loops through the validation function: required, min, max, regex
                for (let indValidation in tempValidations[indElement][validationType]) {
                  if (validationType === 'string') {
                    if (indValidation === 'required') {
                      indYupper = indYupper[indValidation](
                        tempValidations[indElement][validationType][indValidation]
                      );
                    }
                    if (indValidation === 'validationRequired') {
                      indYupper = indYupper.when(
                        tempValidations[indElement][validationType][indValidation]['value'],
                        {
                          is: (value) => value === 'true' || value === true,
                          then: Yup.string(),
                          otherwise: indYupper['required'](
                            tempValidations[indElement][validationType][indValidation]['message']
                          ),
                        }
                      );
                    }

                    if (indValidation === 'validationRequiredOnTrue') {
                      indYupper = indYupper.when(
                        tempValidations[indElement][validationType][indValidation]['value'],
                        {
                          is: (value) => value === 'true' || value === true,
                          then: indYupper['required'](
                            tempValidations[indElement][validationType][indValidation]['message']
                          ),

                          otherwise: Yup.string(),
                          //  otherwise: indYupper['required'](tempValidations[indElement][validationType][indValidation]["message"]),
                        }
                      );
                    }
                    if (indValidation === 'matches') {
                      indYupper = indYupper[indValidation](
                        tempValidations[indElement][validationType][indValidation]['regex'],
                        tempValidations[indElement][validationType][indValidation]['message']
                      );
                    }

                    if (indValidation === 'oneOf') {
                      indYupper = indYupper[indValidation](
                        tempValidations[indElement][validationType][indValidation]['ref'],
                        tempValidations[indElement][validationType][indValidation]['message']
                      );
                    }

                    if (indValidation === 'min' || indValidation === 'max') {
                      indYupper = indYupper[indValidation](
                        tempValidations[indElement][validationType][indValidation]['limit'],
                        tempValidations[indElement][validationType][indValidation]['message']
                      );
                    }
                    if (indValidation === 'email') {
                      indYupper = indYupper[indValidation](
                        tempValidations[indElement][validationType][indValidation]
                      );
                    }
                  }
                  // date validations
                  if (validationType === 'date') {
                    if (indValidation === 'required') {
                      indYupper = indYupper[indValidation](
                        tempValidations[indElement][validationType][indValidation]
                      );
                    }
                    if (indValidation === 'min' || indValidation === 'max') {
                      let date = moment().add(
                        tempValidations[indElement][validationType][indValidation]['limit'],
                        tempValidations[indElement][validationType][indValidation]['unit']
                      );
                      indYupper = indYupper[indValidation](
                        date,
                        tempValidations[indElement][validationType][indValidation]['message']
                      );
                    }
                  }
                }

                tempYup = {
                  ...tempYup,
                  [indElement]: indYupper,
                };
              }
            }

            let multipleTempVal = [],
              multipleTempValidations = [],
              mulTempValidations = { ...tempValidations },
              mulTempVal = { ...tempVals };
            if (isMultiple) {
              multipleTempVal = [...multipleTempVal, { ...mulTempVal }];
              multipleTempValidations = [...multipleTempValidations, { ...mulTempValidations }];
            }
            lnValuePair = {
              ...lnValuePair,
              [innerForm]: isMultiple ? [...multipleTempVal] : { ...tempVals },
            };

            lnValidationPair = {
              ...lnValidationPair,
              [innerForm]: isMultiple ? [...multipleTempValidations] : { ...tempValidations },
            };
            lnyepper = {
              ...lnyepper,
              [innerForm]: isMultiple
                ? Yup.array().of(Yup.object().shape({ ...tempYup }))
                : Yup.object().shape({ ...tempYup }),
            };
          });

          SetEee((prevEeee) => {
            let nameValuePairs = { ...prevEeee.nameValuePairs };
            let nameValidationPairs = { ...prevEeee.nameValidationPairs };
            let yupper = { ...prevEeee.yupper };

            yupper = {
              ...yupper,
              [currentStep]: Yup.object().shape({ ...lnyepper }),
            };
            nameValuePairs = {
              ...nameValuePairs,
              [currentStep]: { ...lnValuePair },
            };

            nameValidationPairs = {
              ...nameValidationPairs,
              [currentStep]: { ...lnValidationPair },
            };

            return {
              ...prevEeee,
              nameValuePairs: { ...nameValuePairs },
              nameValidationPairs: { ...nameValidationPairs },
              yupper: { ...yupper },
            };
          });
        } else {
          let elements = contentData.formsList[currentStep]
            ? contentData.formsList[currentStep].elements
            : null;
          const modalElements = [];
          if (contentData.formsList[currentStep] && contentData.formsList[currentStep].modals) {
            contentData.formsList[currentStep].modals.forEach((modal) => {
              modal.modalElements.forEach((element) => {
                modalElements.push(...element);
              });
            });
          }

          if (modalElements.length > 0) {
            elements.push(...modalElements);
          }
          let isMultiple = contentData.formsList[currentStep]
            ? contentData.formsList[currentStep].isMultiple
            : false;
          let tempVals = getKeyValuePairs(elements)['nameValuePairs'];
          let tempValidations = getKeyValuePairs(elements)['nameValidationPairs'];
          let tempYup = {};

          //loops through each element
          for (let indElement in tempValidations) {
            // loops through the validation type: string, number, date, array
            for (let validationType in tempValidations[indElement]) {
              let indYupper = Yup[validationType]();

              // loops through the validation function: required, min, max, regex
              for (let indValidation in tempValidations[indElement][validationType]) {
                // string validations

                if (validationType === 'string') {
                  if (indValidation === 'required') {
                    indYupper = indYupper[indValidation](
                      tempValidations[indElement][validationType][indValidation]
                    );
                  }
                  if (indValidation === 'validationRequired') {
                    indYupper = indYupper.when(
                      tempValidations[indElement][validationType][indValidation]['value'],
                      {
                        is: (value) => value === 'true' || value === true,
                        then: Yup.string(),
                        otherwise: indYupper['required'](
                          tempValidations[indElement][validationType][indValidation]['message']
                        ),
                      }
                    );
                  }
                  if (indValidation === 'validationRequiredOnTrue') {
                    indYupper = indYupper.when(
                      tempValidations[indElement][validationType][indValidation]['value'],
                      {
                        is: (value) => value === 'true' || value === true,
                        then: indYupper['required'](
                          tempValidations[indElement][validationType][indValidation]['message']
                        ),

                        otherwise: Yup.string(),
                        //  otherwise: indYupper['required'](tempValidations[indElement][validationType][indValidation]["message"]),
                      }
                    );
                  }

                  //Check if passoword and confirm password matches

                  if (tempValidations[indElement][validationType][indValidation][0]) {
                  }

                  if (indValidation === 'oneOf') {
                  }

                  if (indValidation === 'matches') {
                    indYupper = indYupper[indValidation](
                      tempValidations[indElement][validationType][indValidation]['regex'],
                      tempValidations[indElement][validationType][indValidation]['message']
                    );
                  }

                  if (indValidation === 'oneOf') {
                    indYupper = indYupper[indValidation](
                      [
                        Yup.ref(tempValidations[indElement][validationType][indValidation]['ref']),
                        null,
                      ],

                      tempValidations[indElement][validationType][indValidation]['message']
                    );
                  }

                  if (indValidation === 'min' || indValidation === 'max') {
                    indYupper = indYupper[indValidation](
                      tempValidations[indElement][validationType][indValidation]['limit'],
                      tempValidations[indElement][validationType][indValidation]['message']
                    );
                  }
                  if (indValidation === 'email') {
                    indYupper = indYupper[indValidation](
                      tempValidations[indElement][validationType][indValidation]
                    );
                  }
                }
                // date validations
                if (validationType === 'date') {
                  if (indValidation === 'required') {
                    indYupper = indYupper[indValidation](
                      tempValidations[indElement][validationType][indValidation]
                    );
                  }
                  if (indValidation === 'min' || indValidation === 'max') {
                    let date = moment().add(
                      tempValidations[indElement][validationType][indValidation]['limit'],
                      tempValidations[indElement][validationType][indValidation]['unit']
                    );
                    indYupper = indYupper[indValidation](
                      date,
                      tempValidations[indElement][validationType][indValidation]['message']
                    );
                  }
                }
              }

              if (skipAndGo.includes(currentStep) || !content.forms[currentStep].skipAndGo) {
                tempYup = {
                  ...tempYup,
                  [indElement]: indYupper,
                };
              }
            }
          }

          SetEee((prevEeee) => {
            let nameValuePairs = { ...prevEeee.nameValuePairs };
            let nameValidationPairs = { ...prevEeee.nameValidationPairs };
            let yupper = { ...prevEeee.yupper };

            let multipleTempVal = [],
              multipleTempValidations = [],
              mulTempValidations = { ...tempValidations },
              mulTempVal = { ...tempVals };
            if (isMultiple) {
              multipleTempVal = [...multipleTempVal, { ...mulTempVal }];
              multipleTempValidations = [...multipleTempValidations, { ...mulTempValidations }];
            }

            nameValuePairs = {
              ...nameValuePairs,
              [currentStep]: isMultiple ? [...multipleTempVal] : { ...tempVals },
            };

            nameValidationPairs = {
              ...nameValidationPairs,
              [currentStep]: isMultiple ? [...multipleTempValidations] : { ...tempValidations },
            };
            yupper = {
              ...yupper,
              [currentStep]: isMultiple
                ? Yup.array().of(Yup.object().shape({ ...tempYup }))
                : Yup.object().shape({ ...tempYup }),
            };

            return {
              ...prevEeee,
              nameValuePairs: { ...nameValuePairs },
              nameValidationPairs: { ...nameValidationPairs },
              yupper: { ...yupper },
            };
          });
        }
      }
    };

    const eeeUpate = async () => {
      await updateEee();
    };
    eeeUpate();
  }, [
    contentData.formsList,
    contentData.formData,
    contentData.stepKeys,
    mulitpleFormValidation,
    // elementColor,
    content,
    props.currentLanguage,
  ]);

  const submiForm = async (values, innerForm, url) => {
    let apiUrl = '';
    if (innerForm) {
      apiUrl = url;
      /* function to usen user submit form */
      let tempData = await formService.submitForm(
        { values: values, loggedUserEntity: loggedUserEntity },
        userAuthData.access_token,
        SetContentData,
        apiUrl
      );

      if (tempData && (tempData['_Result'] || tempData['result'] || tempData.message)) {
        setData(tempData);
      }
    }
    //Form submit multiple api calls
    else if (
      props.content &&
      props.content.layout &&
      props.content.layout.onSubmitApiCall &&
      // Object.keys(loggedUserEntity).length > 0
      /** Updated by Nisreen according to new structure of loggedUserEntity object */
      loggedUserEntity &&
      loggedUserEntity.data &&
      Object.keys(loggedUserEntity.data).length > 0
    ) {
      let onSubmitCalls = props.content.layout.onSubmitApiCall;

      let callParams = { values: values, loggedUserEntity};
      if (onSubmitCalls.length && onSubmitCalls[0]?.apiconfig?.isLoginConfiguration) {
        callParams['additionalInfo'] = {clientId: selectedClientId}
      }
      let apiResponse = await dispatch(
     
        APIRequestParallel(onSubmitCalls, callParams)
      );

      if (apiResponse.data.message) {
        let directObject = {};
        onSubmitCalls.forEach((apiCalls) => {
          let { objectName } = apiCalls.apiconfig || {};
          let curObj = { [objectName]: apiResponse[objectName] };
          directObject = { ...directObject, ...curObj };
          //  props.setResult(directObject);
        });

        SetContentData((prevContentData) => ({
          ...prevContentData,
          loadingCheck: false,
          isStepFormSubmitted: true,
        }));

        if (apiResponse.data || apiResponse.data.message) {
          setData(apiResponse.data);
        }
      } else {
        let directObject = {};
        onSubmitCalls.forEach((apiCalls) => {
          let { objectName } = apiCalls.apiconfig || {};
          let curObj = { [objectName]: apiResponse[objectName] };
          directObject = { ...directObject, ...curObj };
          //  props.setResult(directObject);
        });

        SetContentData((prevContentData) => ({
          ...prevContentData,
          loadingCheck: false,
          isStepFormSubmitted: true,
        }));

        setData({
          ...SetContentData,
          loadingCheck: false,
          isStepFormSubmitted: true,
        });

        if (apiResponse.data || apiResponse.data.error) {
          setData(apiResponse.data);
        }
      }
      //  if (data && (data['result'] || data['result'] || tempData.message)) {
      //    setData(data);
      //  }
    } else {
      apiUrl = (layout.formSubmit && layout.formSubmit.url) || '';

      /* function to usen user submit form */

      let tempData = await formService.submitForm(
        { values: values, loggedUserEntity: loggedUserEntity },
        userAuthData.access_token,
        SetContentData,
        apiUrl
      );
      if (tempData && (tempData['_Result'] || tempData['result'] || tempData.message)) {
        setData(tempData);
      }
    }
  };

  //make a check before this and add the values from redux before this
  const formik = useFormik({
    //function to make the submit call based on teh form kind
    enableReinitialize: true,
    validationDisabled: true,
    initialValues: { ...eee.nameValuePairs, ...props.formData },
    validationSchema: Yup.object(eee.yupper),
    onSubmit: (values) => submiForm(values),
  });

  useEffect(() => {
    dispatch(validationTriggered());
  }, [skipAndGo.length]);

  useEffect(() => {
    formik.setValues(formik.values);
  }, [mulitpleFormValidation]);

  // const currentForm = content && content.layout && content.layout.formLayoutType || '';
  const currentForm =
    (contentData && contentData.stepKeys && contentData.stepKeys[currentStep]) || '';
  const formElements =
    (contentData &&
      contentData.formsList &&
      contentData.formsList[currentForm] &&
      contentData.formsList[currentForm].elements) ||
    [];
  const listElements = (contentData &&
    contentData?.formsList &&
    contentData?.formsList[currentForm] &&
    contentData?.formsList[currentForm]?.listElements?.elements) || ['dependentTitle'];
  const modals =
    (contentData &&
      contentData.formsList &&
      contentData.formsList[currentForm] &&
      contentData.formsList[currentForm].modals) ||
    (contentData &&
      contentData.formsList &&
      contentData.formsList[currentForm] &&
      contentData.formsList[currentForm].listElements &&
      contentData.formsList[currentForm].listElements.modals) ||
    [];
  const { values = {}, errors = {}, touched = {} } = formik;
  
  
//To hide the stepForm continue and back Button in ProductSelection
  if (formik?.values?.CoverageSelection?.hideTableCoverage==false && currentStep == 3) {
    dispatch(HIDE_CONTINUE_BUTTON({ hideContinueBtn: true }));
    dispatch(HIDE_BACK_BUTTON({ hideBackBtn: true }));
  }

 

  if (formik?.values?.CoverageSelection?.hideTableCoverage==true && currentStep == 3) {
    dispatch(HIDE_CONTINUE_BUTTON({ hideContinueBtn: true }));
    dispatch(HIDE_BACK_BUTTON({ hideBackBtn: true }));
  }

  if (formik?.values?.IdTheft?.hideTableCoverage==false && currentStep == 4) {
    dispatch(HIDE_CONTINUE_BUTTON({ hideContinueBtn: true }));
    dispatch(HIDE_BACK_BUTTON({ hideBackBtn: true }));
  }

  if (formik?.values?.IdTheft?.hideTableCoverage==true && currentStep == 4) {
    dispatch(HIDE_CONTINUE_BUTTON({ hideContinueBtn: true }));
    dispatch(HIDE_BACK_BUTTON({ hideBackBtn: true }));
  }
  if (formik?.values?.LegalCoverage?.hideTableCoverage==false && currentStep == 5) {
    dispatch(HIDE_CONTINUE_BUTTON({ hideContinueBtn: true }));
    dispatch(HIDE_BACK_BUTTON({ hideBackBtn: true }));
  }

  if (formik?.values?.LegalCoverage?.hideTableCoverage==true && currentStep == 5) {
    dispatch(HIDE_CONTINUE_BUTTON({ hideContinueBtn: true }));
    dispatch(HIDE_BACK_BUTTON({ hideBackBtn: true }));
  }

  
  if (formik?.values?.Travel?.hideTableCoverage==false && currentStep == 6) {
    dispatch(HIDE_CONTINUE_BUTTON({ hideContinueBtn: true }));
    dispatch(HIDE_BACK_BUTTON({ hideBackBtn: true }));
  }

  if (formik?.values?.Travel?.hideTableCoverage==true && currentStep == 6) {
    dispatch(HIDE_CONTINUE_BUTTON({ hideContinueBtn: true }));
    dispatch(HIDE_BACK_BUTTON({ hideBackBtn: true }));
  }


  if (formik?.values?.CriticalIllness?.hideTableCoverage==false && currentStep == 7) {
    dispatch(HIDE_CONTINUE_BUTTON({ hideContinueBtn: true }));
    dispatch(HIDE_BACK_BUTTON({ hideBackBtn: true }));
  }

  if (formik?.values?.CriticalIllness?.hideTableCoverage==true && currentStep == 7) {
    dispatch(HIDE_CONTINUE_BUTTON({ hideContinueBtn: true }));
    dispatch(HIDE_BACK_BUTTON({ hideBackBtn: true }));
  }






  const formikValues = useMemo(() => {
    if ( currentForm === 'EmployeeProfile' ) {
      dispatch(SET_EMPLOYEE_PROFILE(values[currentForm]))
    }
    return values[currentForm];
  }, [values && values[currentForm]]);

  const formikErrors = useMemo(() => {
    return errors[currentForm];
  }, [errors && errors[currentForm]]);

  const formikTouched = useMemo(() => {
    return touched[currentForm];
  }, [touched && touched[currentForm]]);

  const ModalComponent = useMemo(() => {
    return (
      modals.length > 0 && (
        <ModalContainer
          modals={modals}
          formName={currentForm}
          content={content}
          formik={formik}
          onCloseModal={onCloseModal}
          modalTitle={modalTitle}
        />
      )
    );
  }, [modals.length, formikValues, formikErrors, formikTouched]);

  let errorFound = '';
  // if (
  //   props.formik.errors[formName] &&
  //   props.formik.errors[formName][element.name] &&
  //   props.formik.touched[formName] &&
  //   props.formik.touched[formName][element.name]
  // ) {
  //   // errorFound1 = props.formik.errors[formName][element.name];
  //   errorFound = true;
  //   console.log(errorFound);
  // }

  // useEffect(() => {
  //   console.log('...........after logout ')
  //   /* use effect to get forms which contains element properties */
  //   const callForms = async () => {
  //     await getForms();
  //   };
  //   callForms();
  // }, [authData.data.length]);
  const filename = { errorFile };

  let imgSrc;
  try {
    imgSrc = require(`../../../../Assets/Images/iconError.png`).default;
  } catch (e) {
    imgSrc = '';
  }
  const showAlert = () => {
    return (
      <div class="alert alert-danger alert-dismissible fade show" role="alert">
        <button type="button" class="close" data-dismiss="alert" aria-label="Close">
          <span
            aria-hidden="true"
            style={{ color: '#002C77', fontSize: '0.875rem', fontFamily: 'NotoSansMedium' }}
          >
            CLOSE
          </span>
        </button>
        {/* <Image filename={filename} alt='alt'/> */}
        <img src={imgSrc} alt="alt" className="img-fluid pr-2 " />
        You have exceeded the maximum number (3) of attempts. Please contact (800)-226-3000 for
        further assistance..
      </div>
    );
  };

  return (
    <div className="container-fluid">
      {props.showTitle && (
        <div className="row">
          <div className="col-sm-12 col-md-12 col-lg-12  py-4 mt-2 px-md-5">
            <h2 className="title-text">{formik.values && formik.values.legalEntityName}</h2>
          </div>
        </div>
      )}
      {
        !props.content.hideSectionHeader && (
          <div className="row">
            <SectionHeader
              title={content?.forms && content?.forms[currentForm]?.displayName}
              style={content.style}
              breadcrumbs={content.breadcrumbs}
              filename={content.filename}
              specialHeaderWidth={content.specialHeaderWidth}
              className={content.className}
            />
          </div>
        )
        //removed px-md-5 in stepFormWrapper class for alignment issue in MFA
      }
      <div className="row">
        <div
          className={` col-sm-9 col-md-12  ${
            layout.formType === 'searchForm' ? 'searchFormWrapper' : 'stepFormWrapper '
          } ${layout.lifeEvent === true ? 'col-lg-12' : layout.formClassName || 'col-lg-9'}`}
        >
          {
            <>
              <form onSubmit={formik.handleSubmit}>
                <FormSelector
                  {...props}
                  contentData={contentData}
                  currentStep={currentStep}
                  handleSubmit={formik.handleSubmit}
                  formik={formik}
                  updateFormData={updateFormData}
                  SetContentData={SetContentData}
                  eee={eee}
                  data={data}
                  maxLength={maxLength}
                  setMaxLength={setMaxLength}
                  skipAndGo={skipAndGo}
                  setSkipAndGo={setSkipAndGo}
                  skipSteps={skipSteps}
                  setSkipSteps={setSkipSteps}
                  setLayoutContent={setLayoutContent}
                  submiForm={submiForm}
                  layoutData={layoutData}
                  currentForm={currentForm}
                  formElements={formElements}
                  listElements={listElements}
                  deleteRecord={deleteRecord}
                  editRecord={editRecord}
                  showContent={showContent}
                  displayContent={displayContent}
                />
              </form>
            </>
          }
        </div>
        {/* <div>
          {modals.map((modal) => {
            const modalElements = [];
            modal.modalElements.forEach((element) => {
              modalElements.push(...element);
            });
            return (
              <Modal
                key={`modal-${modal.modalName}`}
                formik={formik}
                contentData={contentData}
                {...props}
                elements={modalElements}
                formName={currentForm}
                onClose={() => {
                  let key = currentForm + '.' + modal.modalDisplayDependentElement;
                  let value = formik?.values[currentForm][modal.modalDisplayDependentElement];
                  formik && formik.setFieldValue(key, !value);
                }}
                modelData={{
                  elements: modalElements,
                  modalId: modal.modalName,
                  modalTitle: modal.title,
                  modalDisclaimer: modal.disclaimer,
                  modalDescription: modal.description,
                  modalDisplayDependentElement: modal.modalDisplayDependentElement,
                  modalDialog: 'modalDialog',
                }}
              />
            );
          })}
        </div> */}
        {ModalComponent}
        <div>
          {content &&
            content.layout &&
            content.layout.modals &&
            content.layout.modals.map((modal) => {
              return <Modal {...props} modelData={modal} />;
            })}
        </div>
        {(layout.showNavigation &&
          !isSubmitLoading &&
          !loadingCheck &&
          !props.skipForm &&
          !isAPICallInProgress && (
            <div
              className={
                contentData.apiError ||
                !contentData.isStepFormSubmitted ||
                (contentData?.stepKeys?.length &&
                  contentData.stepKeys[currentStep] &&
                  contentData.innerFormContent &&
                  contentData.innerFormContent[contentData.stepKeys[currentStep]])
                  ? 'col-sm-3  col-lg-3 d-none d-lg-block col-lg-pull-3 pr-3 side-content  bs-vertical-wizard'
                  : 'd-none'
              }
            >
              <StepperNavigation
                stepKeys={contentData.stepKeys}
                goBackStep={goBackStep}
                checkStatus={checkStatus}
                currentStep={currentStep}
                {...props}
              />
            </div>
          )) ||
          null}
      </div>
    </div>
  );
};

export default FormGenerator;
