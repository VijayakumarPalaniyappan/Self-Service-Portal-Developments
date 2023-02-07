import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import Image from '../Image/';
import moment from 'moment';
import { useSelector } from 'react-redux';
import { formatter } from '../..//Atoms/Currency/index';
import FormatHelper from '../../Utils/Helper/FormatHelper';
import ServiceHelper from '../../../App/Utils/Helper/MappingHelper';
import './styles.css';
import { reduxConstants } from '../../../Common/Constants/index';
import Linker from '../Linker';
import $ from 'jquery';
import ToolTip from '../ToolTip';

const ReadOnly = (props) => {
  const serviceHelper = new ServiceHelper();
  const formatHelper = new FormatHelper();

  let {
    id,
    name,
    label,
    filename,
    imageAfter,
    element,
    formik = {},
    value = '',
    hideLabel,
    hideElement,
    hidden,
    shouldShowOnYes,
    image,
    readOnlyClassWrapper,
    imageClassWrapper,
    imageAdditionalClass,
    config = {},
    formName,
    modalPopUp,
    modalName,
    styleClass,
    editable,
    divClassName,
    style,
    showContent,
    displayContent = {},
    disabled=false,
    disabledStyle={}
  } = props;
  element.disable && alert(element.disable)
  let imageHidden = '';
  // TODO: after adding default value functionality in middleware we need to remove adding element.value
  if (!value) value = (element && element.value) || '';
  let { data: constantsList } = useSelector((storeState) => storeState.entities.constants);
  let loggedUserEntity =
    useSelector((store) => eval(reduxConstants.GetLoggedUserLegalEntity.uiPath)) || {};
  let { onNextResponseList } = useSelector((storeState) => storeState.entities.response);
  const [edit, setEdit] = useState(false);
  let displayValue = (formik.values && formik.values[id] && formik.values[id][name]) || '';
  if (displayValue === '' && value) displayValue = value;

  let formList = (displayValue, config) => {
    return displayValue.map((value) => {
      if (config.optionsname && constantsList && constantsList[config.optionsname]) {
        let obj = constantsList[config.optionsname].find((o) => o.value === value);
        if (obj) value = obj['text'];
      }
      return <li className="list-style">{value}</li>;
    });
  };

  useEffect(() => {
    // getting values for existing response
    if (element && element.valueConfig) {
      let redObj = eval(element.valueConfig.reduxObject) || {};
      displayValue = serviceHelper.getValue(element.valueConfig.mapperObject, redObj);
    }
  }, [element, loggedUserEntity, onNextResponseList]);

  // Formats values in list
  if (Array.isArray(displayValue) && config.displayType && config.displayType === 'list') {
    displayValue = formList(displayValue, config);
  } else if (Array.isArray(displayValue)) {
    let result = '';
    for (let i = 0; i < displayValue.length; i++) {
      let tempString = displayValue[i];

      tempString = formatString(tempString);
      result += tempString;
      if (i !== displayValue.length - 1) {
        result += ', ';
      }
    }
    displayValue = result;
  }

  displayValue = formatString(displayValue);

  function formatString(str) {
    let tempString = str;
    // get values
    if (element && element.valueConfig) {
      let redObj = eval(element.valueConfig.reduxObject) || {};
      tempString = serviceHelper.getValue(element.valueConfig.mapperObject, redObj);
      if (formik && formik.values && formik.values[formName]) {
        if (!formik.values[formName][element.name])
          formik.setValues({
            ...formik.values,
            [formName]: {
              ...formik.values[formName],
              ...{ [element.name]: tempString },
            },
          });
      }
    }
    // Formats constants
    if (config && config.optionsname && constantsList[config.optionsname]) {
      let obj = constantsList[config.optionsname].find((o) => o.value === tempString);
      if (obj) tempString = obj['text'];
    }

    // Formats date
    if (element.config && element.config.valueType === 'date' && tempString) {
      let date = new Date(value);

      if (element.config.format && moment(date, element.config.format, true).isValid()) {
        tempString = moment(date).format(element.config.format);
      } else {
        tempString = '';
      }
    }

    // Formats currency
    if (element.config && element.config.valueType === 'currency' && tempString) {
      tempString = formatter(element.config.locale, element.config.currency).format(
        value || tempString
      );
    }

    return tempString;
  }

  let formattedDisplayValue = '';

  const [finalDisplayValue, setFinalDisplayValue] = useState('');

  const [imgToggling, setImgToggling] = useState(false);

  formattedDisplayValue = displayValue;

  if (element && element.formatType === 'SSN') {
    let ssnTemp = displayValue.replace(/[^\d]/g, '');

    formattedDisplayValue = '***-**-' + ssnTemp.slice(5, 9);
  }

  const imageToggler = () => {
    if (!imgToggling) {
      setFinalDisplayValue(formatHelper.getFormatSSN(displayValue));
    } else {
      let ssnTemp = displayValue.replace(/[^\d]/g, '');

      setFinalDisplayValue('***-**-' + ssnTemp.slice(5, 9));
    }

    setImgToggling(!imgToggling);
  };
  const [showLoader, setShowLoader] = useState(false);
  const editAPI = () => {
    setEdit(true);
    //  setShowLoader(true);
    if (modalName) {
      if (modalPopUp) {
        $(`#${modalName}`).modal('toggle');
        props.formik &&
          props.formik.setValues({
            [formName]: {
              ...props.formik.values[formName],
              [`${modalName}Validations`]: true,
            },
            ...props.formik.values,
          });
      } else if (!showLoader) {
        setShowLoader(false);
        $(`#${modalName}`).modal('hide');
        props.formik &&
          props.formik.setValues({
            [formName]: {
              ...props.formik.values[formName],
              [`${modalName}Validations`]: false,
              ...props.formik.values,
            },
          });
      }
    }
  };

  const deleteAPI = () => {
    if (element.expression) {
      props.formik &&
        props.formik.setValues({
          [formName]: {
            ...props.formik.values[formName],
          },
          ...props.formik.values,
        });
    }

    for (let i = 0; i < element.formikPath.length; i++) {
      let keyString = element.formikPath[i];
      let elementName = keyString;
      elementName &&
        elementName.split('.').forEach((reduxPropertyName) => {
          elementName = reduxPropertyName;
        });
      let key = props.formName + '.' + elementName;
      let value = '';
      formik.setFieldValue(key, value);
    }
    element.hidden = true;
    hidden = true;
    imageHidden = 'hidden';
  };

  useEffect(() => {
    // getting values for existing response

    setFinalDisplayValue(formattedDisplayValue);
  }, [formattedDisplayValue]);
  

  let additionalClasses = hideElement
    ? 'hideElement'
    : (image && readOnlyClassWrapper ? `row ` + readOnlyClassWrapper : `row `) || ``;
    const radioSelectedValue = useSelector((storeState) => storeState?.employeeProfile?.radioSelectedValue)
  const contentToShow = displayContent && displayContent[formName] || [];
  return contentToShow.includes(id) || contentToShow.length === 0 ? (
    (element && element.insideSpan &&   
    <span 
    disabled={disabled}
    style={style && !element.nameAndRelation ? '' : disabled? disabledStyle : style}>
    {!element.nameAndRelation ? `${element.content}${displayValue} ` : `${element.nameAndRelation}${displayValue} `}
    </span>)  
    || (
      <div className={(shouldShowOnYes && (radioSelectedValue=='Waive' || radioSelectedValue == -1) )? 'hideElement ' : additionalClasses} style={style} hidden={hidden}>
        <div className={` ${imageClassWrapper || ``}`}>
          {image && (
            <Image
              key={Math.random()}
              // className={`card-header-image align-self-end element-image ml-3 mr-2`}
              className={`panel-side-image align-self-end element-image`}
              filename={image || filename}
            />
          )}
        </div>
        <div
          style={{
            display: `${element.display || 'grid'}`,
          }}
          className={` ${
            'label ' + element.containerClassName + '' + element.styleClass || `label `
          }`}
        >
          {!hideLabel && (
            <>
              <div className="row">
                <div className="col-12">
                  <label
                    className={`${
                      element.labelClassName ? `ro-label-header ` + element.labelClassName : ''
                    }`}
                    htmlFor={id}
                  >
                    {label}
                  </label>
                </div>
              </div>
            </>
          )}

          {((formik.values && formik.values[id] && formik.values[id][name]) || value) &&
            ((config && config.displayStyle && config.displayStyle === 'list' && (
              <>{displayValue}</>
            )) || (
              <div class="row">
                {/* <div className=""> */}
                {/* <div className={`${element.contentClassName || `label-content col-12`}`}> */}
                {/*  <div className={`${element.contentClassName || `label-content col-12`}`}> */}
                <div
                  className={`${
                    element.contentClassName && element.imageClassWrapper
                      ? `ro-label-value ` + element.contentClassName
                      : element.contentClassName || `label-content col-12 ` +'' + element.paddingTop
                    } ${element && element.labelClassName ? element.labelClassName : ""}
                  } `}
                >
                  {finalDisplayValue}
                  {element && element?.imageToggle && (
                    // <div className={`${element.imageClassName || `label-content`}`}>
                    <Image
                      key={Math.random()}
                      className={`clickImageToggle`}
                      hideDefaultClass={true}
                      classNameWrapper={'d-inline pl-1'}
                      filename={element && element.imageToggle}
                      onClick={imageToggler}
                    />
                    // </div>
                  )}
                </div>
                {element && element?.imageAfter && (
                  <div
                    style={{
                      display:
                        formik?.values &&
                        formik.values[formName] &&
                        formik.values[formName][element?.name] != ''
                          ? 'inline-block'
                          : 'none',
                    }}
                    className={`${element.imageClassName || `label-content`}`}
                  >
                    <div className="row">
                      {element &&
                        element?.imageAfter &&
                        //add row here
                        imageAfter.map((imageElement, index) => {
                          if (!imageElement.forAddress) {
                            let image = imageElement.image;
                            let functionName = imageElement.functionName;

                            return (
                              <>
                                <div className={`${element.imageAdditionalClass}`}>
                                  <Image
                                    key={Math.random()}
                                    className={`clickImageToggle`}
                                    // className={`card-header-image align-self-end element-image ml-3 mr-2`}
                                    filename={imageElement.image}
                                    onClick={imageElement.edit ? editAPI : deleteAPI}
                                  />
                                </div>
                              </>
                            );
                          } else {
                            return (
                              <ToolTip
                                filename={imageElement.image}
                                toolTip={imageElement.toolTip}
                                forAddress={imageElement.forAddress}
                              />
                            );
                          }
                        })}
                    </div>
                  </div>
                )}
                {element.urlLink && (
                  <>
                    <div className="font-weight-bold urlLink">
                      <Linker to={element?.urlLink?.url}>{element?.urlLink?.text}</Linker>
                    </div>
                  </>
                )}
              </div>
              // </div>
            ))}
        </div>
      </div>
    )
  ) : null;
};
ReadOnly.propTypes = {
  id: PropTypes.string,
  name: PropTypes.string,
  label: PropTypes.string,
};
ReadOnly.defaultProps = {
  className: '',
};

export default ReadOnly;