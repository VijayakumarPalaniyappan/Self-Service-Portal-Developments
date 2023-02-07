import React, { useEffect, useState } from 'react';
import { validationTriggered } from '../../../../Store/Slices/Entities/response/index';
import { handleFormChange } from '../../../../Store/Slices/Entities/response/index';
import { useDispatch, useSelector } from 'react-redux';
import { CHANGE_LANGUAGE } from '../../../../Store/Slices/Language';
import { STORE_IN_REDUX } from '../../../../Store/Slices/Process';
import { UPDATE_DEPENDENT_LIST } from '../../../../Store/Slices/EmployeeProfile';
// import { CHANGE_THEME } from '../../../../Store/Slices/ThemeValues';
import { CHANGE_THEME, UPDATE_THEME, CONFIGURE_THEME } from '../../../../Store/Slices/Theme';
import appConfig from '../../../../appConfig';
import { useHistory } from 'react-router-dom';
import ServiceHelper from '../../../Utils/Helper/MappingHelper';
import FileUploader from '../../../Molecules/FileUploader/index';
import TableWrapper from '../../../Molecules/TableWrapper/index';
import http from '../../../../Common/Services/HttpService/index';
import { constantsList as defaultConstants } from '../../../../Common/Constants/index';
import { callConstants } from '../../../../Store/Slices/Entities/constants/index';
import ManipulationService from '../../../../Common/Services/ManipulationService/index';
import { formatter } from '../../../Atoms/Currency/index';
import DotProgressBar from '../../../Molecules/DotProgressBar/index';
import Modal from '../../../Molecules/Modal';
import ListContainer from '../../../Molecules/ListContainer';
import ListElements from '../../../Molecules/ListElements';
import $ from 'jquery';
import { dataValidation } from '../../../Utils/Validator/DatabaseValidator';
import defaultTheme from '../../../../Theming/Themes/defaultTheme';
import Video from '../../../Atoms/Video';
import useFormProgress from '../FormGenerator/UseFormProgress';
import { HIDE_CONTINUE_BUTTON, HIDE_BACK_BUTTON } from '../../../../Store/Slices/StepForm';
import DependentCollapse from '../../../Atoms/DependentCollapse';
import ProductTable from '../../../Molecules/ProductTable';
// import {  useSelector } from 'react-redux';
// const { contentData, handleSubmit, currentStep, formik } = props;
// const { formData, goForward, goBack, cancel, steps, stepKeys } = contentData;
// import Collapse from '../../../Atoms/Collapse';

import { STORE_DEPENDENT_ADDRESS, HIDE_ROW } from '../../../../Store/Slices/HideShowRow';
import {
  APIRequestParallel,
  APIRequestSequential,
  APIRequestSequential2,
  onLoadAPI,
} from '../../../../Store/Slices/Entities/response/index';
import Loader from '../../../Atoms/Loader';

import {
  Input,
  Select,
  Button,
  ButtonGroup,
  MercerButton,
  RadioButtonGroup,
  Checkbox,
  ReadOnly,
  PanelSideHeader,
  Currency,
  Tile,
  TitleCard,
  BoxCard,
  ElementsCard,
  TableCard,
  Label,
  StatementCard,
  Image,
  Linker,
  FileDownloader,
  IconDropdown,
  ThemeDropdown,
  ProgressBar,
  ViewListCard,
  TreeCard,
  PanelCard,
  SelectList,
  Charter,
  Legends,
  CheckboxList,
  AccordionList,
  GenerateFileButton,
  RadioButton,
  ButtonDropDown,
  TextArea,
  Notification,
  DisplayCount,
  Timer,
  ToolTip,
  Collapse,
  TextContainer,
  ListComponent,
  ImageText,
  StickyNote,
  TextReadOnlyLabel,
  ListItem,
  Line,
  Section,
  FileUpload,
} from '../../../Atoms';

import InputColor from '../../../Atoms/InputColor';

import { getValueFromKeyString } from '../../../Utils/Helper/GetValueFromKeyString';
import { indexOf } from 'lodash';
import { isEmpty, get } from 'lodash';


const Elementor = (props) => {
  const {
    elements,
    element,
    formik,
    formName,
    isMultiple,
    useConter,
    editKey,
    errorFound,
    constantsList,
    result,
    innerFormName,
    showContent = [],
    contentData,

    editRecord = () => { },
    deleteRecord = () => { },
    displayContent = {},
  } = props;

  // const [currentStep, setCurrentStep] = useState(0);
  const [visitedStep, setVisitedStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState([]);

  const formDataFromRedux = useSelector(
    (storeState) => storeState?.employeeProfile?.radioSelectedValue
  );
  const { disableAnswersRadioStatus = false, disableAll = null, skipProduct = null, DependentInformation, eligibilityMessages = [] } = useSelector((storeState) => storeState.insuredInfo);
  let len = eligibilityMessages.filter((arr) => arr.includes('No')).length;
  let test;
  // useEffect(() => {


  // }, [DependentInformation[0]?.eligibleForCoverage===false]);
  for (let i = 0; i < len.length; i++)
    eligibilityMessages.filter((arr) => arr.slice(0, 1) === String(i) && arr.includes('No') ? test[i] = 1 : '')
  let temp = (eligibilityMessages[0])
  let empNotEligible = temp && temp[0] && temp[0].includes('No')
  // element.name === "continueProductButton" && eligibilityMessages && eligibilityMessages[0] && alert("e : " + len)
  const reduxFunctions = {
    UPDATE_DEPENDENT_LIST: UPDATE_DEPENDENT_LIST,
    STORE_IN_REDUX: STORE_IN_REDUX,
  };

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

  const currentStep = useSelector((storeState) => storeState.stepForm.currentStep);
  const [isEdit, setEdit] = useState(false);
  let { counter } = props;
  if (!useConter) counter = editKey;
  let [tempValue, setTempValue] = useState(element?.defaultValue || '');

  if (formik && formik.values && formik.values[formName] === undefined) {
    //   formik.values[formName] = {};
  }
  const dispatch = useDispatch();
  const serviceHelper = new ServiceHelper();
  const [showLoader, setShowLoader] = useState(false);
  // const navigate = useNavigate();
  const history = useHistory();

  const [isShown, setIsShown] = useState(false);

  //To navigate to next screen
  // nextPath(path) {
  //   this.props.history.push(path);
  // }

  let apiCall = () => { };

  let disabled = false;
  let dynamicButtons = [];
  let loggedUserEntity = useSelector((storeState) => storeState.auth.loggedUserEntity);
  let SearchGBPForLegalEntity = useSelector(
    (storeState) => storeState.entities.response.onLoadResponseList.SearchGBPForLegalEntity
  );
  let initNewEnrollmentProcess = useSelector(
    (storeState) => storeState.entities.response.onLoadResponseList.initNewEnrollmentProcess
  );

  let MFAAddEmployeeData = useSelector(
    (storeState) => storeState.entities.response.onLoadResponseList.MFAAddEmployeeData
  );
  let formikFromRedux = useSelector((storeState) => storeState.hideShowRow.dependentAddress);
  let currentReduxState = useSelector((storeState) => storeState);
  const employeeProfile = useSelector((storeState) => storeState.employeeProfile.employeeProfile);
  const hasErrors = !isEmpty(formik && formik.errors && formik?.errors[formName]);
  let handleChange = (e) => {
    if (!formik) setTempValue(e.target.value);
    if (!isMultiple && typeof props.setSkipAndGo == 'function') {
      props.setSkipAndGo((prevSkipAndGo) => {
        if (!prevSkipAndGo.includes(formName)) {
          prevSkipAndGo.push(formName);
          dispatch(validationTriggered());
        }
        return prevSkipAndGo;
      });
    }
    if (element.skipStepsValue) {
      props.setSkipSteps((prevSkipSteps) => {
        if (e.target.value == element.skipStepsValue) {
          if (prevSkipSteps.indexOf(props.currentStep + 2) < 0)
            prevSkipSteps.push(props.currentStep + 2);

          if (prevSkipSteps.indexOf(props.currentStep + 1) > -1) {
            prevSkipSteps.splice(prevSkipSteps.indexOf(props.currentStep + 1), 1);
          }
        } else {
          if (!prevSkipSteps.includes(props.currentStep + 1))
            prevSkipSteps.push(props.currentStep + 1);

          if (prevSkipSteps.indexOf(props.currentStep + 2) > -1) {
            prevSkipSteps.splice(prevSkipSteps.indexOf(props.currentStep + 2), 1);
          }
        }
        return prevSkipSteps;
      });
    }
    if (props.innerForm) dispatch(handleFormChange(props.parentForm, formik));

    if (element.manipulationServiceConfig) {
      const { manipulationServiceConfig } = element || {};
      let srcValue = formik.values[formName][manipulationServiceConfig.manipulationSRCA] || 0;
      let desValue = parseFloat(
        e.target.value.replace(/,/g, '.').replace(/\s/g, '').replace(/€/g, '')
      );
      srcValue = parseFloat(srcValue).toFixed(2);
      let manipulatedValue = ManipulationService.operatorSelector(
        srcValue,
        desValue,
        manipulationServiceConfig.manipulationFunction
      );
      if (isNaN(manipulatedValue)) {
        manipulatedValue = ``;
      } else {
        if (manipulatedValue <= 0) manipulatedValue = '0';
        if (manipulatedValue == 0) manipulatedValue = '0';
      }
      formik.handleChange(e);
    }
  };

  let handleBlur = (event, element, formik) => {
    if (element.dataMapping) {
      let value = event.target.value;
      if (value) {
        let subSegment = formik.values;
        element.dataMapping.controlObjPath &&
          element.dataMapping.controlObjPath.split('.').forEach((name) => {
            if (name) {
              if (subSegment[name]) {
                subSegment = subSegment[name];
              }
            }
          });
        if (element.dataMapping.mappingComtrol && element.dataMapping.mappingData && subSegment) {
          let mapData;
          mapData = element.dataMapping.mappingData.find((dataObj) => {
            return dataObj[element.dataMapping.sourceControl] == value;
          });
          subSegment[element.dataMapping.mappingComtrol] = mapData
            ? mapData[element.dataMapping.mappingComtrol]
            : '';
        }

        formik.setValues({
          ...formik.values,
          ...subSegment,
        });
      }
    }
  };

  const { availableLanguages, currentLanguage } = useSelector((storeState) => storeState.language);
  var availableLanguagesMobile = [];
  const handleLanguageChange = (event) => {
    dispatch(CHANGE_LANGUAGE(event.target.value));
    http.setLanguage(event.target.value);
    defaultConstants.forEach((element) => {
      dispatch(callConstants(element));
    });
  };

  //Get the available themes from store from which is in config file
  // const { availableThemes, currentTheme } = useSelector((storeState) => storeState.theme);

  //Get the available themes from store from which is in config file
  // const { availableThemes, currentTheme } = useSelector((storeState) => storeState.theme);
  let { availableThemes, currentTheme } = useSelector((storeState) => storeState.theme);
  if (availableThemes.length == 0) {
    //Getting available themes from confi if server is not connected
    availableThemes = appConfig.theme.availableThemes;
  } else {
    //Calling the util function to validate the structure of data
    availableThemes = dataValidation(availableThemes);
  }

  let getAllThemes = useSelector((storeState) => storeState?.theme.selectedThemeData);
  if (Object.keys(getAllThemes).length === 0) {
    getAllThemes = defaultTheme;
  }
  //Handle theme Change
  const handleThemeChange = (event) => {
    dispatch(CHANGE_THEME(event.target.value));
  };

  //Handle update theme
  const handleUpdateThemeChange = (event) => {
    dispatch(UPDATE_THEME(event.target.value));
  };

  //Handle configure theme
  const handleConfigureThemeChange = (event) => {
    dispatch(CONFIGURE_THEME(event.target.value));
  };
  //Handle temporary scenarios - insured section
  const handleScenarioChange = (event) => {
    //dispatch(CONFIGURE_THEME(event.target.value));
  };

  //Handle Sign out
  const handleSignOut = (e, element) => {
    $('#userLogout').modal('show');
  };

  const handleCollapse = (e, element) => {
    $('.collapse').collapse('show');
  };

  //Handle api call
  const onLoadApiCall = (element) => {
    let onLoadCalls = element.onLoadApiCall;
    let data = dispatch(
      APIRequestSequential2(onLoadCalls, {
        data: formik.values,
        loggedUserEntity,
        SearchGBPForLegalEntity,
        initNewEnrollmentProcess,
      })
    );
  };

  //Handle click to show and hide div
  const handleClick = (event) => {
    // toggle shown state
    setIsShown((current) => !current);

    // or simply set it to true
    // setIsShown(true);
  };

  if (element?.disabled && formik) {
    /* To apply element disabled property in single and multi form*/
    if (isMultiple) {
      if (element.config && element.config.disableValue) {
        if (formik.values[formName][counter][element.disabled] === element.config.disableValue) {
          disabled = true;
        }
      } else {
        if (!formik.values[formName][counter][element.disabled]) {
          disabled = true;
        }
      }
    } else {
      if (element.config && element.config.disableValue) {
        if (formik.values[formName][element.disabled] == element.config.disableValue) {
          disabled = true;
        }
      } else {
        if (!formik.values[formName][element.disabled]) {
          disabled = true;
        }
      }
    }
  }

  if (element?.getDynamicButtons) {
    let buttons = element.buttons || [];
    dynamicButtons = buttons.map((curButton, index) => {
      return { ...curButton, ...{ value: props.value || '' } };
    });
  }

  if (element?.displayConfigInfo) {
    if (
      element.displayConfigInfo.field &&
      element.displayConfigInfo.takenFrom &&
      result[element.displayConfigInfo.takenFrom] &&
      result[element.displayConfigInfo.takenFrom][props.mulitpleIndex] &&
      result[element.displayConfigInfo.takenFrom][props.mulitpleIndex][
      element.displayConfigInfo.field
      ] != (formik && formik.values[formName][element.displayConfigInfo.field])
    ) {
      return '';
    }
  }

  const elementorSwitch = () => {
    /* function to select which element to render*/
    let elementName = '';
    let elementValue;
    let elementId = '';
    let isRequiredValidation = '';

    if (props.innerForm && isMultiple) {
      elementName = `${formName}[${innerFormName}][${counter}].${element.name}`;
      elementValue =
        formik &&
        formik.values &&
        formik.values[formName] &&
        formik.values[formName][innerFormName] &&
        formik.values[formName][innerFormName][counter] &&
        formik.values[formName][innerFormName][counter][element.name];

      isRequiredValidation =
        formik &&
          formik.errors &&
          formik.errors[formName] &&
          formik.errors[formName][innerFormName] &&
          formik.errors[formName][innerFormName][counter] &&
          formik.errors[formName][innerFormName][counter][element.name]
          ? true
          : false;
      elementId = elementName;
    } else if (props.innerForm) {
      elementName = `${formName}[${innerFormName}].${element.name}`;
      elementValue =
        formik &&
        formik.values &&
        formik.values[formName] &&
        formik.values[formName][innerFormName] &&
        formik.values[formName][innerFormName][element.name];
      isRequiredValidation =
        formik &&
          formik.errors &&
          formik.errors[formName] &&
          formik.errors[formName][innerFormName] &&
          formik.errors[formName][innerFormName][element.name]
          ? true
          : false;
      elementId = elementName;
    } else {
      elementName = isMultiple
        ? `${formName}[${counter}].${element.name}`
        : `${formName}.${element.name}`;
      elementValue = isMultiple
        ? formik &&
        formik.values &&
        formik.values[formName] &&
        formik.values[formName][counter] &&
        formik.values[formName][counter][element.name]
        : formik &&
        formik.values &&
        formik.values[formName] &&
        formik.values[formName][element.name];

      elementId = isMultiple
        ? `${formName}[${counter}].${element.name}`
        : `${formName}.${element.name}`;
      isRequiredValidation = isMultiple
        ? formik &&
          formik.errors &&
          formik.errors[formName] &&
          formik.errors[formName][counter] &&
          formik.errors[formName][counter][element.name]
          ? true
          : false
        : formik &&
          formik.errors &&
          formik.errors[formName] &&
          formik.errors[formName][element.name]
          ? true
          : false;
    }

    if (element.valueConfig) {
      if (props.result && Object.keys(props.result).length > 0) {
        if (props.resultIndex >= 0 && props.parentElementName) {
          if (props.result[props.parentElementName]) {
            let sourceElements = element.valueConfig.source.map((elementNameFrArray) => {
              return props.result[props.parentElementName][props.resultIndex]
                ? props.result[props.parentElementName][props.resultIndex][elementNameFrArray]
                : '';
            });
            elementValue = serviceHelper.getSatusUsingDate(sourceElements, element) || '';
          }
        }
      }
    }

    const keyDate = new Date().getTime();
    switch (element.type) {
      case 'charter':
        return (
          <Charter
            title={element.title}
            symbol={element.symbol}
            type={element.chartType}
            displayLegend={element.displayChartLegend}
            {...props}
          />
        );

      case 'legends':
        return <Legends {...props} />;

      case 'currency':
        return (
          <Currency
            key={elementId}
            id={elementId}
            type={element.type}
            label={element.label}
            name={elementId}
            value={elementValue}
            requiredValidation={isRequiredValidation}
            disabled={disabled}
            onChange={(e) => {
              if (formik) {
                formik.handleChange(e);
              }
              handleChange(e);
            }}
            onBlur={formik && formik.handleBlur}
            locale={element.locale}
            currency={element.currency}
            decimal={element.decimal}
          />
        );
      case 'panelSideHeader':
        return (
          <PanelSideHeader
            label={element.label}
            formSideHeader={element.formSideHeader}
            formSideBigHeader={element.formSideBigHeader}
            formMandatory={element.formMandatory}
            formSideHeaderContact={element.formSideHeaderContact}
            formSideHeaderWithImage={element.formSideHeaderWithImage}
            mandatory={element.mandatory}
            filename={element.filename}
            hideDefaultClass={element.hideDefaultClass}
            hideElement={serviceHelper.hideElement(element, formik, formName)}
            imgStyle={element.imgStyle}
            forRegisteration={element.forRegisteration}
            config={element.config}
          >
            {' '}
          </PanelSideHeader>
        );
      case 'productTable': return (<ProductTable elements={element.elements} id={element.id} value={element.value} />);
      case 'readOnly':
        return (
          <ReadOnly
            key={element.name}
            label={element.labelTitle}
            image={element.image}
            imageContent={element.imageContent}
            imageAfter={element.imageAfter}
            value={element.value}
            display={element.display}
            hideElement={serviceHelper.hideElement(element, formik, formName)}
            hidden={element.hidden}
            name={element.name}
            hideLabel={element.hideLabel}
            id={element.id}
            url={element.url}
            path={element.path}
            config={element.config}
            containerClassName={element.containerClassName}
            imageAdditionalClass={element.imageAdditionalClass}
            shouldShowOnYes={element.shouldShowOnYes}
            readOnlyClassWrapper={element.readOnlyClassWrapper}
            imageClassWrapper={element.imageClassWrapper}
            modalPopUp={element.modalPopUp}
            modalName={element.modalName}
            editable={element.editable}
            style={element.style}
            showContent={showContent}
            displayContent={displayContent}
            {...props}
          >
            {' '}
          </ReadOnly>
        );

      case 'displayCount':
        return (
          <DisplayCount
            key={element.name}
            label={element.label}
            image={element.image}
            value={element.value}
            name={element.name}
            hideLabel={element.hideLabel}
            id={formName}
            config={element.config}
            containerClassName={element.containerClassName}
            {...props}
          >
            {' '}
          </DisplayCount>
        );
      case 'titleCard':
        return (
          <TitleCard
            style={element.style}
            image={element.image}
            id={elementId}
            className={element.className}
            {...props}
          >
            {' '}
          </TitleCard>
        );

      case 'boxCard':
        return (
          <BoxCard
            style={element.style}
            image={element.image}
            value={element.value}
            className={element.className}
            {...props}
          >
            {' '}
          </BoxCard>
        );

      case 'elementsCard':
        return (
          <ElementsCard
            key={elementId}
            id={elementId}
            style={element.style}
            image={element.image}
            className={element.className}
            {...props}
          >
            {' '}
          </ElementsCard>
        );

      case 'tile':
        return (
          <Tile
            {...props}
            style={element.config && element.config.style}
            image={element.image}
            // hidden={element.hidden}
            hidden={
              serviceHelper.hideElement(element, formik, formName)
                ? serviceHelper.hideElement(element, formik, formName)
                : element.hidden
            }
            value={element.value ? element.value : elementValue ? elementValue : props.value}
            className={element.className}
            config={element.config}
          >
            {' '}
          </Tile>
        );

      case 'panelCard':
        return (
          <PanelCard
            {...props}
            key={element.style}
            style={element.style}
            image={element.image}
            className={element.className}
            showContent={showContent}
            id={element.id}
          >
            {' '}
          </PanelCard>
        );

      case 'accordinCard':
        return (
          <AccordionList
            key={element.style}
            style={element.style}
            image={element.image}
            value={element.value}
            className={element.className}
            {...props}
          >
            {' '}
          </AccordionList>
        );

      case 'label':
        return (
          <Label
            key={element.name}
            style={element.style}
            image={element.image}
            value={element.value}
            hidden={
              serviceHelper.hideElement(element, formik, formName)
                ? serviceHelper.hideElement(element, formik, formName)
                : element.hidden
            }
            className={element.className}
            {...props}
          >
            {' '}
          </Label>
        );
      case 'notification':
        return (
          <Notification
            key={element.name}
            style={element.style}
            value={element.value}
            className={element.className}
            {...props}
          >
            {' '}
          </Notification>
        );

      case 'statementCard':
        return (
          <StatementCard
            key={element.style}
            style={element.style}
            image={element.image}
            value={element.value}
            className={element.className}
            {...props}
          ></StatementCard>
        );

      case 'tablesCard':
        return (
          <TableCard
            id={'id'}
            key={element.style}
            style={element.style}
            image={element.image}
            value={element.value}
            className={element.className}
            cardMembers={element.cardMembers}
            {...props}
          >
            {' '}
          </TableCard>
        );
      case 'textarea':
        return (
          <TextArea
            {...props}
            key={elementId}
            id={elementId}
            type={element.type}
            label={element.label}
            element={element}
            name={elementId}
            hideElement={serviceHelper.hideElement(element, formik, formName)}
            disabled={disabled ? disabled : element.disabled}
            rows={element.rows}
            // value={elementValue}
            value={element.value ? element.value : elementValue ? elementValue : props.value}
            requiredValidation={isRequiredValidation}
            onChange={(e) => {
              if (formik && formik.handleChange) {
                formik.handleChange(e);
              }
              handleChange(e);
            }}
            onBlur={(e) => {
              handleBlur(e, element, formik);
              if (formik && formik.handleBlur) {
                formik.handleBlur(e);
              }
            }}
            hidden={element.hidden}
          ></TextArea>
        );

      case 'section':
        return (
          <Section
            {...props}
            key={elementId}
            id={elementId}
            type={element.type}
            label={element.label}
            element={element}
            name={elementId}
            divScroll={element.divScroll}
            hideElement={serviceHelper.hideElement(element, formik, formName)}
            link={element.link}
            linkText={element.linkText}
            disabled={disabled ? disabled : element.disabled}
            scroll={element.scroll}
            rows={element.rows}
            // value={elementValue}
            value={element.value ? element.value : elementValue ? elementValue : props.value}
            requiredValidation={isRequiredValidation}
            onChange={(e) => {
              if (formik && formik.handleChange) {
                formik.handleChange(e);
              }
              handleChange(e);
            }}
            onBlur={(e) => {
              handleBlur(e, element, formik);
              if (formik && formik.handleBlur) {
                formik.handleBlur(e);
              }
            }}
            hidden={element.hidden}
          ></Section>
        );
      case 'ViewListCard':
        return (
          <ViewListCard
            key={element.title}
            style={element.style}
            image={element.image}
            value={element.value}
            className={element.className}
            result={result}
            {...props}
          ></ViewListCard>
        );
      case 'TreeCard':
        return (
          <TreeCard
            key={element.title}
            style={element.style}
            image={element.image}
            className={element.className}
            result={result}
            {...props}
          ></TreeCard>
        );

      case 'selectList':
        return (
          <SelectList
            key={elementName}
            id={elementName}
            label={element.label}
            disabled={disabled}
            className={element.className}
            defaultValue={element.defaultValue ? element.defaultValue : ''}
            value={
              !disabled
                ? elementValue
                : element.selectType === 'language'
                  ? { currentLanguage }
                  : element.selectType === 'theme'
                    ? { currentTheme }
                    : ''
            }
            onClick={(e) => { }}
            onChange={(e) => {
              if (element.selectType === 'language') {
                handleLanguageChange(e);
              }
              if (element.selectType === 'theme') {
                handleThemeChange(e);
              }
              if (element.selectType === 'updateTheme') {
                handleUpdateThemeChange(e);
              }

              if (element.selectType === 'configureTheme') {
                handleConfigureThemeChange(e);
              }
              if (element.selectType === 'changeScenario') {
                handleScenarioChange(e);
              }
              if (formik) {
                formik.handleChange(e);
              }
              if (element.populateFormData) {
                serviceHelper.setFormDataMapping(
                  elements,
                  formik,
                  formName,
                  counter,
                  e.target.value
                );
              }
              handleChange(e);
            }}
            onBlur={formik && formik.handleBlur}
            requiredValidation={isRequiredValidation}
            options={
              element.populateFormData
                ? serviceHelper.getFormDataList(formik, element)
                : element.options
                  ? element.options
                  : constantsList[element.optionsname]
                    ? constantsList[element.optionsname]
                    : // : element.optionKind &&
                    //   divisionOptions[element.optionKind] &&
                    //   divisionOptions[element.optionKind].options
                    // ? divisionOptions[element.optionKind].options
                    element.selectType === 'language'
                      ? availableLanguages
                      : element.selectType === 'theme'
                        ? availableThemes
                        : element.selectType === 'updateTheme'
                          ? availableThemes
                          : element.selectType === 'configureTheme'
                            ? availableThemes
                            : []
            }
            {...props}
          />
        );

      case 'select':
        return (
          <Select
            key={elementName}
            id={elementName}
            label={element.label}
            multipleSelect={element.multipleSelect}
            disabled={disabled}
            requiredVal={
              element?.validations?.string?.required ||
              element?.validations?.string?.validationRequiredOnTrue
            }
            className={element.className}
            defaultValue={
              element.defaultValue
                ? element.defaultValue
                : // : element.optionKind &&
                //   divisionOptions[element.optionKind] &&
                //   divisionOptions[element.optionKind].options
                // ? divisionOptions[element.optionKind].options[0].value
                ''
            }
            selectedValue={elementValue ? elementValue : tempValue}
            onChange={(e) => {
              if (element.selectType === 'language') {
                handleLanguageChange(e);
              }
              if (element.selectType === 'theme') {
                handleThemeChange(e);
              }
              if (element.selectType === 'updateTheme') {
                handleUpdateThemeChange(e);
              }
              if (element.selectType === 'configureTheme') {
                handleConfigureThemeChange(e);
              }
              if (formik) {
                formik.handleChange(e);
              }
              if (element.populateDataConfig) {
                serviceHelper.setFormDataMapping(
                  elements,
                  formik,
                  formName,
                  counter,
                  e.target.value
                );
              }

              //serviceHelper.handleChange(props, formName, isMultiple);
              handleChange(e);
              if (element.parentOnChange) {
                props.parentOnChange(e);
              }
            }}
            onBlur={formik && formik.handleBlur}
            requiredValidation={isRequiredValidation}
            options={
              element.populateDataConfig
                ? serviceHelper.generateDataList(formik, element.populateDataConfig)
                : element.options
                  ? element.options
                  : constantsList[element.optionsname]
                    ? constantsList[element.optionsname]
                    : // : element.optionKind &&
                    //   divisionOptions[element.optionKind] &&
                    //   divisionOptions[element.optionKind].options
                    // ? divisionOptions[element.optionKind].options
                    element.selectType === 'language'
                      ? availableLanguages
                      : element.selectType === 'theme'
                        ? availableThemes
                        : element.selectType === 'updateTheme'
                          ? availableThemes
                          : element.selectType === 'configureTheme'
                            ? availableThemes
                            : []
            }
            {...props}
            value={elementValue ? elementValue : props.value ? props.value : tempValue}
            currentStep={currentStep}
          />
        );

      case 'radioButton':
        return (
          <RadioButton
            {...props}
            key={element.name}
            id={element.name}
            name={elementId}
            value={elementValue}
            defaultValue={element.defaultValue}
            onChange={(e) => {
              if (formik) {
                formik.handleChange(e);
              }
              //serviceHelper.handleChange(props, formName, isMultiple);
              handleChange(e);
            }}
            onBlur={formik && formik.handleBlur}
            requiredValidation={isRequiredValidation}
            inputs={element.inputs}
            isRadio={element.isRadio}
            buttons={dynamicButtons}
          />
        );

      case 'radioButtonGroup':
        return (
          <RadioButtonGroup
            key={keyDate}
            id={element.name}
            element={element}
            radioLabel={element.label}
            style={element.style}
            required={
              element?.validations?.string?.required ||
              element?.validations?.string?.validationRequiredOnTrue
            }
            labelClassName={element.labelClassName}
            name={elementId}
            value={elementValue}
            radioClassWrapper={element.radioClassWrapper}
            hidden={element.hidden}
            defaultValue={element.defaultValue}
            onChange={(e) => {
              if (formik) {
                formik.handleChange(e);
                //Update options
                serviceHelper.updateReadOnly(e.target.value, element, formik, formName, props);
                formik.handleChange(e);
              }
            }}
            onBlur={formik && formik.handleBlur}
            requiredValidation={isRequiredValidation}
            inputs={element.inputs}
            shouldShowOnYes={element.shouldShowOnYes}
            isRadio={element.isRadio}
            hideElement={serviceHelper.hideElement(element, formik, formName)}
            radioAdditionalClasses={element.radioAdditionalClasses}
            forRegisteration={element.forRegisteration}
            noNeedAstrik={element.noNeedAstrik}
            currentStep={currentStep}
          />
        );

      case 'CheckboxList':
        return <CheckboxList {...props} key={element.name} id={element.name} name={elementId} />;

      case 'button':
        return (
          <Button
            result={props.result || {}}
            callback={props.parentAction || ''}
            config={element.config || {}}
            mulitpleIndex={props.mulitpleIndex || ''}
            key={element.name}
            id={element.id ? element.id : element.name}
            hidden={serviceHelper.hideOnloadElements(formik, props, element)}
            icon={element.icon}
            modalPopUp={element.modalPopUp}
            hideElement={serviceHelper.hideElement(element, formik, formName)}
            className={element.className}
            outline={element.outline}
            data-dismiss={element['data-dismiss']}
            name={elementId}
            disabled={(element.buttonType && hasErrors) || element.disabled}
            modalName={element.modalName}
            formik={formik}
            formName={formName}
            expression={element.expression}
            link={element.link}
            shouldCallTimer={element.shouldCallTimer}
            timer={element.timer}
            backButton={true}
            iconButton={element.iconButton}
            buttonPurpose={element.buttonPurpose}
            onClickApiCall={element.onClickApiCall}
            shouldHideOnEdit={element.shouldHideOnEdit}
            shouldSetAnswersRadio={element.shouldSetAnswersRadio}
            onClick={(e, notEligible) => {
              if (element.name == 'backProductButton') {
                dispatch(HIDE_CONTINUE_BUTTON({ hideContinueBtn: false }));
                dispatch(HIDE_BACK_BUTTON({ hideBackBtn: false }));

                let skipSteps;
                props.contentData.goBack();
              }

              if (element.name == 'continueFormButton') {
                dispatch(HIDE_CONTINUE_BUTTON({ hideContinueBtn: false }));
                dispatch(HIDE_BACK_BUTTON({ hideBackBtn: false }));
                props?.contentData?.goForward(
                  3,
                  props.content,
                  formik.dirty,
                  formik.errors,
                  formik.setTouched,
                  formik.touched,
                  formik.formValues,
                  props.skipSteps
                );
              }

              if (
                (element.name == 'continueTableCoverageButton' &&
                  radioSelectedValue == 'Waive' &&
                  currentStep == 'CoverageSelection') ||
                (element.name === "continueProductButton" && notEligible)
              ) {
                dispatch(HIDE_CONTINUE_BUTTON({ hideContinueBtn: false }));
                dispatch(HIDE_BACK_BUTTON({ hideBackBtn: false }));
                props.contentData.goForward(
                  3,
                  props.content,
                  formik.dirty,
                  formik.errors,
                  formik.setTouched,
                  formik.touched,
                  formik.formValues,
                  props.skipSteps
                );
              }

              if (
                element.name == 'continueTableCoverageButton' &&
                radioSelectedValueIDTheft == 'Waive' &&
                currentStep == 'IdTheft'
              ) {
                dispatch(HIDE_CONTINUE_BUTTON({ hideContinueBtn: false }));
                dispatch(HIDE_BACK_BUTTON({ hideBackBtn: false }));
                props.contentData.goForward(
                  3,
                  props.content,
                  formik.dirty,
                  formik.errors,
                  formik.setTouched,
                  formik.touched,
                  formik.formValues,
                  props.skipSteps
                );
              }

              if (
                element.name == 'continueTableCoverageButton' &&
                (radioSelectedValueLegalCoverage == 'Waive' || radioSelectedValueLegalCoverage >= 0) &&
                currentStep == 'LegalCoverage'
              ) {
                dispatch(HIDE_CONTINUE_BUTTON({ hideContinueBtn: false }));
                dispatch(HIDE_BACK_BUTTON({ hideBackBtn: false }));
                props.contentData.goForward(
                  3,
                  props.content,
                  formik.dirty,
                  formik.errors,
                  formik.setTouched,
                  formik.touched,
                  formik.formValues,
                  props.skipSteps
                );
              }

              if (
                element.name == 'continueTableCoverageButton' &&
                radioSelectedValueTravel == 'Waive'
              ) {
                console.log('Jeny Log ->', "Inside eeeeeeeeee");
                dispatch(HIDE_CONTINUE_BUTTON({ hideContinueBtn: false }));
                dispatch(HIDE_BACK_BUTTON({ hideBackBtn: false }));
                props.contentData.goForward(
                  3,
                  props.content,
                  formik.dirty,
                  formik.errors,
                  formik.setTouched,
                  formik.touched,
                  formik.formValues,
                  props.skipSteps
                );
              }

              let disableConfig;
              if (
                currentStep == 'CoverageSelection' &&
                (radioSelectedValue == 'Waive' || radioSelectedValue == -1) &&
                element.name == 'continueTableCoverageButton'
              ) {
                disableConfig = true;
              } else if (
                currentStep == 'IdTheft' &&
                (radioSelectedValueIDTheft == 'Waive' || radioSelectedValueIDTheft == -1) &&
                element.name == 'continueTableCoverageButton'
              ) {
                disableConfig = true;
              } else if (
                currentStep == 'LegalCoverage' &&
                (radioSelectedValueLegalCoverage == 'Waive' ||
                  radioSelectedValueLegalCoverage == -1 ||
                  radioSelectedValueLegalCoverage == '' ||
                  radioSelectedValueLegalCoverage != -1) &&
                element.name == 'continueTableCoverageButton'
              ) {
                disableConfig = true;
              }

              else if (
                currentStep == 'Travel' &&
                (radioSelectedValueTravel == 'Waive' || radioSelectedValueTravel == -1) &&
                element.name == 'continueTableCoverageButton'
              ) {
                console.log('Jeny Log ->', "Inside else if");
                disableConfig = true;
              }

              //To toggle elements on button click
              if (!disableConfig && element?.displayConfig) {
                serviceHelper.showToggleElements(formik, props, element);
              }
              //To make api call
              if (element?.apiCallArray) {
                function setResponsePayloadData(responseData) {
                  if (element && element.reduxCall) {
                    const storeCall = reduxFunctions[element.reduxCall] || '';
                    const response = get(responseData, element.reduxData);
                    dispatch(UPDATE_DEPENDENT_LIST(response));
                  }
                }
                const storePayload = (element && element.storePayload) || false;
                setShowLoader(true);
                serviceHelper.apiCallArray(
                  formik,
                  props,
                  element,
                  loggedUserEntity,
                  SearchGBPForLegalEntity,
                  formName,
                  currentReduxState,
                  storePayload,
                  setResponsePayloadData
                );
              }

              if (element?.apiCall) {
                let response = '';
                function setResponsePayload(responseData) {
                  response = responseData;
                  dispatch(STORE_IN_REDUX(response));
                }

                setShowLoader(true);
                serviceHelper.apiCall(
                  formik,
                  props,
                  element,
                  currentReduxState,
                  setResponsePayload
                );
              }
              if (element.config && element.config.type === 'redirect') {
                // if ( !registerationError.hasError && registerationError.errorCount < 3 )
                // history.push(element.config.redirectURL);
                // else if ( registerationError.hasError && registerationError.errorCount >= 3 )
                history.push(element.config.redirectURL);
              }

              if (element.download) {
                serviceHelper.download(formik, props, element);
              }
            }}
            element={element}
            showContent={showContent}
            buttonForEmail={element.buttonForEmail}
            buttonForPhone={element.buttonForPhone}
            images={element.images}
            buttonName={element.name}
            registerOrRetrieve={element.registerOrRetrieve}
            hideButton={element.hideButton}
            flexPlacement={element.flexPlacement}
            currentStep={currentStep}
          >
            {element.label}
          </Button>
        );

      case 'mercerButton':
        // return <MercerButton onClick={showEmailVerificationCodeDiv}>{element.label}</MercerButton>;
        return (
          <MercerButton
            props={element}
            onClick={() => {
              // if (element.showElement) {
              //   showEmailVerificationCodeDiv();
              // } else if (element.showElementSubmit) {
              //   hideEmailVerificationCodeDiv();
              // }
            }}
          >
            {element.label}
          </MercerButton>
        );
      case 'buttonDropDown':
        return (
          <ButtonDropDown
            key={element.name}
            id={element.name}
            className={element.className}
            name={elementId}
            outline={element.outline}
            dropDown={element.dropDown}
            menuList={element.menuList}
          >
            {element.label}
          </ButtonDropDown>
        );
      case 'buttonGroup':
        return (
          <ButtonGroup
            buttons={element.buttonList}
            onClick={(event) => {
              props.setResultData(
                props.result,
                event.target.name === 'All' ? '' : event.target.name
              );
            }}
          />
        );
      case 'checkbox':
        return (
          <Checkbox
            key={formName[element.name]}
            id={formName[element.name] || element.name}
            label={element.label}
            disabled={element.disabled}
            hideElement={serviceHelper.hideElement(element, formik, formName)}
            element={element}
            visibility={element.visibility}
            hidden={element.hidden}
            name={elementId}
            elementStyle={element.style}
            isForInsuredWaive={element.isForInsuredWaive}
            classNameWrapper={element.classNameWrapper}
            additionalCheck={element.additionalCheck}
            value={elementValue != '' ? elementValue : false}
            onChange={(e) => {
              if (formik) {
                e.currentTarget.value = e.currentTarget.checked;
                const isChecked = e.currentTarget.checked;

                formik.handleChange(e);
                if (element.populateCheckBoxValue) {
                  serviceHelper.updatingCheckBox(
                    element,
                    formik,
                    formName,
                    props,
                    e.currentTarget.value,
                    formikFromRedux
                  );
                }
                if (element.populateValue) {
                  let tempAddress = serviceHelper.populateValues(
                    element,
                    formik,
                    formName,
                    props,
                    e.currentTarget.value,
                    formikFromRedux,
                    employeeProfile
                  );
                  const newAddress = {
                    line1: tempAddress.line1,
                    line2: tempAddress.line2,
                    zipCode: tempAddress.zipCode,
                    city: tempAddress.city,
                    state: tempAddress.state,
                    country: tempAddress.country,
                  };
                  const hasAddress =
                    tempAddress &&
                      tempAddress.line1 &&
                      tempAddress.zipCode &&
                      tempAddress.city &&
                      tempAddress.state &&
                      tempAddress.country
                      ? true
                      : false;
                  const hasTempAddress =
                    formikFromRedux &&
                      formikFromRedux.line1 &&
                      formikFromRedux.zipCode &&
                      formikFromRedux.city &&
                      formikFromRedux.state &&
                      formikFromRedux.country
                      ? true
                      : false;
                  // if (name === "DependentInformation.liveInSameAddress" ) {
                  //   if ( element && element.populateValue && element.populateValue.hiddenValues) {
                  //     if ( isChecked ) {
                  //       dispatch(HIDE_FIELDS(element.populateValue.hiddenValues));
                  //     } else {
                  //       dispatch(HIDE_FIELDS([]));
                  //     }
                  //   }
                  //   dispatch(HIDE_ROW(isChecked))
                  // }
                  if (isChecked) {
                    if (hasAddress || hasTempAddress) {
                      const newDependentAddress = hasAddress
                        ? newAddress
                        : hasTempAddress
                          ? formikFromRedux
                          : {};
                      dispatch(HIDE_ROW(isChecked));
                      dispatch(STORE_DEPENDENT_ADDRESS(newDependentAddress));
                    }
                  } else {
                    dispatch(HIDE_ROW(false));
                    dispatch(STORE_DEPENDENT_ADDRESS({}));
                  }
                }
              }
              handleChange(e);
            }}
            /*   onChange={(e) => {
                if (element && element.defaultCheck && formik) {
                  let newobj = formik.values[formName];
                  newobj.forEach((obj) => {
                    obj[element.name] = '';
                  });
                  formik.setValues({
                    ...formik.values,
                    [formName]: [...newobj],
                  });
                }
                e.currentTarget.value = e.currentTarget.checked;
                if (formik) {
                  formik.handleChange(e);
                }
                if (element.resetMappingDataConfig && e.currentTarget.value === 'true') {
                  serviceHelper.clearFormDataMapping(
                    elements,
                    element.resetMappingDataConfig,
                    formik,
                    formName,
                    counter
                  );
                }
              }
              handleChange(e);
            }}
            /*   onChange={(e) => {
              if (element && element.defaultCheck && formik) {
                let newobj = formik.values[formName];
                newobj.forEach((obj) => {
                  obj[element.name] = '';
                });
                formik.setValues({
                  ...formik.values,
                  [formName]: [...newobj],
                });
              }
              e.currentTarget.value = e.currentTarget.checked;
              if (formik) {
                formik.handleChange(e);
              }
              if (element.resetMappingDataConfig && e.currentTarget.value === 'true') {
                serviceHelper.clearFormDataMapping(
                  elements,
                  element.resetMappingDataConfig,
                  formik,
                  formName,
                  counter
                );
              }
              //serviceHelper.handleChange(props, formName, isMultiple);
              handleChange(e);
            }} */
            onBlur={formik && formik.handleBlur}
          />
        );

      //Created this componenent for line
      case 'line':
        return (
          <Line
            {...props}
            style={element.config && element.config.style}
            image={element.image}
            hideElement={serviceHelper.hideElement(element, formik, formName)}
            value={element.valueArray}
            valueIn={element.valueIn}
            title={element.title}
            className={element.className}
            config={element.config}
            hidden={element.hidden}
            iconClass={element.iconClass}
            headerClass={element.headerClass}
            listClass={element.listClass}
            olClass={element.olClass}
            id={element.id}
            showContent={showContent}
          >
            {' '}
          </Line>
        );

      case 'collapse':
        return (
          <Collapse
            className={element.className}
            key={element.name}
            title={element.title}
            onClick={element.click}
            subOptions={element.options}
            link={element.link}
            notMenu={element.notMenu}
            video={element.video}
            documents={element.documents}
            linksToDownload={element.linksToDownload}
            showFinalDiv={element.showFinalDiv}
            linkAdditionalClass={element.linkAdditionalClass}
            modalName={element.modalName}
            pdfURL={element.pdfURL}
            hideElement={serviceHelper.hideElement(element, formik, formName)}
            upArrow={element.upArrow}
            downArrow={element.downArrow}
            content={element.content || []}
            panelLinks={element.panelLinks}
          />
        );

      case 'image':
        return (
          <Image
            key={element.filename}
            filename={element.filename}
            alt={element.alt}
            className={element.className}
            classNameWrapper={element.classNameWrapper}
            style={element.style}
            hideDefaultClass={element.hideDefaultClass}
            isLeftLabel={element.isLeftLabel ? true : false}
            label={element.label}
            hidden={element.hidden}
            formSideHeaderWithImage={element.formSideHeader}
            toolTip={element.toolTip}
            name={element.name}
            modalName={element.modalName}
            pdfURL={element.pdfURL}
            hideElement={serviceHelper.hideElement(element, formik, formName)}
            onClick={() => {
              history.push(element.to);
            }}
          ></Image>
        );

      case 'link':
        return (
          <Linker
            callback={props.parentAction || ''}
            key={element.name}
            id={element.name}
            label={element.name}
            name={element.name}
            to={element.to}
            title={element.title}
            style={element.style}
            className={element.className}
            hidden={serviceHelper.hideOnloadElements(formik, props, element)}
            moveNextStep={element.moveNextStep}
            hideElement={serviceHelper.hideElement(element, formik, formName)}
            role={element.role}
            data-toggle={element['data-toggle']}
            aria-haspopup={element['aria-haspopup']}
            aria-expanded={element['aria-expanded']}
            {...props}
          >
            {element.value}
          </Linker>
        );

      case 'fileDownloader':
        return (
          <FileDownloader
            key={element.name}
            id={element.name + element.value}
            fileName={element.value}
            fileExt={element.fileExt}
            convertText={element.convertText}
            fileContent={element.content}
            text={element.text}
            {...props}
          ></FileDownloader>
        );

      case 'iconDropdown':
        //code for profile dropdown
        let availableProfile = [];
        if (element.name === 'profileDropdown') {
          let profileDropdownTemp = element.options;
          for (let i = 0; i < profileDropdownTemp.length; i++) {
            var currentProfile = profileDropdownTemp[i];
            if (currentProfile.text === 'Log Out') {
              availableProfile.push({
                ...currentProfile,
                click: (e) => {
                  handleSignOut(e, element);
                },
              });
            } else if (currentProfile.text === 'Contact Us') {
              availableProfile.push({
                ...currentProfile,
                click: (e) => { },
              });
            } else if (currentProfile.text === 'Security Settings') {
              let subOpt = [];
              availableProfile.push({
                ...currentProfile,
                click: (e) => { },
              });
            }
            element.options = availableProfile;
          }
        }
        //Code for language icon dropdown in mobile version
        let availableLanguagesTemp = [...availableLanguages];
        for (let i = 0; i < availableLanguagesTemp.length; i++) {
          var currentLanguage = availableLanguagesTemp[i];
          availableLanguagesMobile.push({
            ...currentLanguage,
            click: (e) => {
              dispatch(CHANGE_LANGUAGE(availableLanguagesTemp[i].value));
            },
          });
        }

        return (
          <>
            <IconDropdown
              dropDownType={element.dropDownType}
              filename={element.filename}
              alt={element.alt}
              className={element.className}
              classNameWrapper={element.classNameWrapper}
              iconPrefix={element.iconPrefix}
              iconName={element.iconName}
              dropdownClassName={element.dropdownClassName}
              optionType={element.optionType}
              options={
                element.populateDataConfig
                  ? serviceHelper.generateDataList(formik, element.populateDataConfig)
                  : element.options
                    ? element.options
                    : constantsList[element.optionsname]
                      ? constantsList[element.optionsname]
                      : element.selectType === 'languageMobile'
                        ? availableLanguagesMobile
                        : element.selectType === 'profileDropdown'
                          ? availableProfile
                          : []
              }
            />
          </>
        );

      // case 'themeDropdown':
      //   return (
      //     <ThemeDropdown
      //       dropDownType={element.dropDownType}
      //       filename={element.filename}
      //       alt={element.alt}
      //       className={element.className}
      //       classNameWrapper={element.classNameWrapper}
      //       iconPrefix={element.iconPrefix}
      //       iconName={element.iconName}
      //       dropdownClassName={element.dropdownClassName}
      //       options={element.options}
      //       optionType={element.optionType}
      //     ></ThemeDropdown>
      //   );

      case 'fileUploader':
        return (
          <FileUploader
            {...props}
            element={element}
            filename={element.filename}
            alt={element.alt}
            className={element.className}
          ></FileUploader>
        );

      case 'dotProgressBar':
        return (
          <DotProgressBar
            {...props}
            element={element}
            alt={element.alt}
            className={element.className}
          ></DotProgressBar>
        );

      case 'generateFile':
        return (
          <GenerateFileButton
            key={element.filename}
            filename={element.filename}
            alt={element.alt}
            className={element.className}
            element={element}
          ></GenerateFileButton>
        );

      case 'progressBar':
        return (
          <ProgressBar
            percentage={element.percentage}
            value={element.value}
            bgColor={element.bgColor}
            element={element}
            barStyle={element.barStyle}
            limit={element.limit}
          />
        );

      case 'color':
        return (
          <InputColor
            {...props}
            key={elementId}
            id={elementId}
            type={element.type}
            label={element.label}
            update={element.update}
            element={element}
            name={elementId}
            disabled={disabled}
            value={elementValue}
            requiredValidation={isRequiredValidation}
            onChange={(e) => {
              if (formik && formik.handleChange) {
                formik.handleChange(e);
              }
              handleChange(e);
            }}
            onBlur={(e) => {
              handleBlur(e, element, formik);
              if (formik && formik.handleBlur) {
                formik.handleBlur(e);
              }
            }}
            hidden={element.hidden}
          />
        );

      case 'timer':
        return (
          <Timer
            {...props}
            key={element.name}
            id={element.name}
            label={element.name}
            name={element.name}
            style={element.config && element.config.style}
            image={element.image}
            value={element.value ? element.value : elementValue ? elementValue : props.value}
            valueIn={element.valueIn}
            className={element.className}
            config={element.config}
            enableElement={element.enableElement}
            hideElement={serviceHelper.hideElement(element, formik, formName)}
          >
            {' '}
          </Timer>
        );
      //Created this componenent for blue information box with image
      case 'stickyNote':
        return (
          <StickyNote
            {...props}
            style={element.config && element.config.style}
            image={element.image}
            hideElement={serviceHelper.hideElement(element, formik, formName)}
            value={element.valueArray}
            valueIn={element.valueIn}
            shouldShowOnYes={element.shouldShowOnYes}
            title={element.title}
            color={element.color}
            borderColor={element.borderColor}
            secondTitle={element.secondTitle}
            thirdTitle={element.thirdTitle}
            className={element.className}
            config={element.config}
            hidden={element.hidden}
            iconClass={element.iconClass}
            headerClass={element.headerClass}
            listClass={element.listClass}
            olClass={element.olClass}
            notNumbered={element.notNumbered}
            MultipleTitleStyles={element.MultipleTitleStyles}
            classNameWrapper={element.classNameWrapper}
          >
            {' '}
          </StickyNote>
        );

      //Created this componenent for product list
      case 'listItem':
        return (
          <ListItem
            {...props}
            style={element.config && element.config.style}
            image={element.image}
            hideElement={serviceHelper.hideElement(element, formik, formName)}
            value={element.valueArray}
            valueIn={element.valueIn}
            title={element.title}
            description={element.description}
            imageIcon={element.imageIcon}
            iconDescription={element.iconDescription}
            checkboxName={element.checkboxName}
            checkboxValue={element.checkboxValue}
            className={element.className}
            config={element.config}
            hidden={element.hidden}
            modalName={element.modalName}
            pdfUrl={element.pdfUrl}
            additionalCheck={element.additionalCheck}
            iconClass={element.iconClass}
            headerClass={element.headerClass}
            listClass={element.listClass}
            urlIcon={element.urlIcon}
            olClass={element.olClass}
            notNumbered={element.notNumbered}
            onChange={(e) => {
              if (formik) {
                e.currentTarget.value = e.currentTarget.checked;
              }
            }}
          >
            {' '}
          </ListItem>
        );

      case 'toolTip':
        return (
          <ToolTip
            {...props}
            style={element.config && element.config.style}
            image={element.image}
            value={element.value ? element.value : elementValue ? elementValue : props.value}
            valueIn={element.valueIn}
            className={element.className}
            config={element.config}
            toolTip={element.toolTip}
            filename={element.filename}
            toolTipConfig={element.toolTipConfig}
            hidden={element.hidden}
            hideElement={serviceHelper.hideElement(element, formik, formName)}
          >
            {' '}
          </ToolTip>
        );

      case 'table':
        const { contentData, tableRowMapper, updateFormData } = props;
        const { columns, mobileColumns, mobilePanel } = props.element;
        const tables =
          (contentData &&
            contentData.formsList &&
            contentData.formsList[formName] &&
            contentData.formsList[formName].tables) ||
          [];

        let tableProps = {};
        tables.forEach((table) => {
          if (table && table.tableId === element.tableId) {
            tableProps = table;
          }
        });
        return (
          <TableWrapper
            name={formName}
            hideElement={serviceHelper.hideElement(element, formik, formName)}
            updateFormData={updateFormData}
            allFormData={formik.values[formName]}
            elements={[]}
            tableRowMapper={tableRowMapper}
            constantsList={constantsList}
            columns={columns}
            mobileColumns={mobileColumns}
            mobilePanel={mobilePanel}
            editRecord={editRecord}
            deleteRecord={deleteRecord}
            {...props}
            {...tableProps}
          />
        );

      case 'textContainer':
        return (
          <TextContainer
            config={element && element.config}
            descriptionContainerStyle={element.descriptionContainerStyle}
            descriptionSubtitle={element.descriptionSubtitle}
            descriptionSubtitleClassName={element.descriptionSubtitleClassName}
            descriptionTitle={element.descriptionTitle}
            descriptionTitleClassName={element.descriptionTitleClassName}
            hasList={element.hasList}
            listClassName={element.listClassName}
            listElements={element.listElements}
            name={element.name}
            title={element.title}
            titleClassName={element.titleClassName}
            titleStyle={element.titleStyle}
            showContent={showContent}
            id={element.id}
          />
        );

      case 'listContainer':
        return (
          <ListContainer
            containerStyle={element.containerStyle}
            containerClassName={element.containerClassName}
            elements={element.elements}
            showContent={showContent}
            id={element.id}
          />
        );

      case 'listComponent':
        return (
          <ListComponent
            elements={element.elements}
            listClassName={element.listClassName}
            listStyle={element.listStyle}
          />
        );

      case 'imageText':
        return (
          <ImageText
            badge={element.badge}
            badgeContainerClassName={element.badgeContainerClassName}
            badgeContainerStyle={element.badgeContainerStyle}
            badgeStyle={element.badgeStyle}
            bagdeClassName={element.bagdeClassName}
            containerClassName={element.containerClassName}
            containerStyle={element.containerStyle}
            fileName={element.fileName}
            imageClassName={element.imageClassName}
            imageStyle={element.imageStyle}
            label={element.label}
            name={element.name}
            subtitle={element.subtitle}
            subtitleClassName={element.subtitleClassName}
            subtitleStyle={element.subtitleStyle}
            textClassName={element.textClassName}
            textStyle={element.textStyle}
            id={element.id}
            showContent={showContent}
          />
        );
      //Created this componenent fortext and readonly
      case 'textReadOnlyLabel':
        return (
          <TextReadOnlyLabel
            {...props}
            key={elementId}
            id={elementId}
            type={element.type}
            format={element.format}
            hidden={element.hidden}
            tile={element.tile}
            tileInfo={element.tileInfo}
            classNameWrapper={element.classNameWrapper}
            hideElement={serviceHelper.hideElement(element, formik, formName)}
            label={element.label}
            placeholder={element.placeholder}
            element={element}
            name={elementId}
            disabled={disabled}
            value={isEdit ? tempValue : elementValue}
            errorFound={errorFound}
            requiredValidation={isRequiredValidation}
            optionValues={element.optionValues}
            valueStyle={element.valueStyle}
            onChange={(e) => {
              if (formik && formik.handleChange) {
                setTempValue(e.target.value);
                setEdit(true);
              }
              //serviceHelper.handleChange(props, formName, isMultiple);
              handleChange(e);
            }}
            onBlur={(e) => {
              handleBlur(e, element, formik);
              if (formik && formik.handleBlur) {
                formik.handleBlur(e);
              }
              if (formik && formik.handleChange) {
                formik.handleChange(e);
              }
              handleBlur(e, element, formik);
            }}
          // hidden={element.hidden}
          />
        );
      case 'video':
        return (
          <Video
            id={element.id}
            width={element.width}
            height={element.height}
            src={element.src}
            type={element.type}
            style={element.style}
          />
        );

      //Created this componenent for dependentCollapse
      case 'dependentCollapse':
        return (
          <DependentCollapse
            {...props}
            name={element.name}
            id={element.id}
            hideElement={serviceHelper.hideElement(element, formik, formName)}
            // dependents={element.dependents}
            accidentCoverageDependents={element.accidentCoverageDependents}
            dependents={element.dependents}
            accidentCoverageDependentsFirstOption={element.accidentCoverageDependentsFirstOption}
            accidentCoverageDependentsSecondOption={element.accidentCoverageDependentsSecondOption}
            accidentCoverageDependentsThirdOption={element.accidentCoverageDependentsThirdOption}
            value={element.value}
            questions={element.questions}
            dependentInfo={element.dependentInfo}
            currentStep={currentStep}
            scenarios={element.scenarios}
          >
            {' '}
          </DependentCollapse>
        );

      case 'fileUpload':
        return (
          <FileUpload
            {...props}
            element={element}
            value={elementValue}
            filename={element.filename}
            alt={element.alt}
            className={element.className}
            name={element.name}
            onChange={(e) => {
              formik.setFieldValue(element.name, e.currentTarget.files);
            }}
          ></FileUpload>
        );
      default:
        const disableFutureDates = (element && element.disableFutureDates) || false;
        return (
          <Input
            {...props}
            key={elementId}
            id={elementId}
            nId={element.id}
            type={element.type}
            format={element.format}
            hidden={element.hidden}
            tile={element.tile}
            tileInfo={element.tileInfo}
            classNameWrapper={element.classNameWrapper}
            hideElement={serviceHelper.hideElement(element, formik, formName)}
            label={element.label}
            placeholder={element.placeholder}
            element={element}
            name={elementId}
            disabled={disabled}
            // value={isEdit ? tempValue : elementValue}
            value={elementValue}
            errorFound={errorFound}
            requiredValidation={isRequiredValidation}
            passwordStrengthBar={element.passwordStrengthBar}
            shouldBeReadOnly={element.shouldBeReadOnly}
            icons={element.icons}
            shouldTriggerError={element.shouldTriggerError}
            shouldClearOnReset={element.shouldClearOnReset}
            className={element.className}
            style={element.style}
            payload={element.payload}
            specialIconLayout={element.specialIconLayout}
            disableFutureDates={disableFutureDates}
            manualDate={element.manualDate}
            // image={element.image}
            // imageContent={element.imageContent}
            imageAfter={element.imageAfter}
            buttonAfter={element.buttonAfter}
            elementsAfter={element.elementsAfter}
            shouldShowOnYes={element.shouldShowOnYes}
            onChange={(e) => {
              if (formik && formik.handleChange) {
                // setTempValue(e.target.value);
                // setEdit(true);
                formik.handleChange(e);
              }
              //serviceHelper.handleChange(props, formName, isMultiple);
              handleChange(e);
            }}
            onBlur={(e) => {
              handleBlur(e, element, formik);
              if (formik && formik.handleBlur) {
                formik.handleBlur(e);
              }
              // if (formik && formik.handleChange) {
              //   formik.handleChange(e);
              // }
              handleBlur(e, element, formik);
            }}
          // hidden={element.hidden}
          />
        );
    }
  };

  return elementorSwitch();
};

export default Elementor;
