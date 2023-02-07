//import { validationTriggered } from '../../../Store/Slices/Entities/response/index'
import { apiConstants } from '../../../Common/Constants';
import appConfig from '../../../appConfig';
import { array, bool } from 'yup';
import FormatHelper from '../../Utils/Helper/FormatHelper';
import http from '../../../Common/Services/HttpService';
import { useDispatch, useSelector } from 'react-redux';
import {
  APIRequestParallel,
  APIRequestSequential,
  APIRequestSequential2,
  onLoadAPI,
} from '../../../Store/Slices/Entities/response/index';
import { isObject } from 'lodash';
const formatHelper = new FormatHelper();
class ServiceHelper {
  //User already entered data(from other Form), is mapped to configured field while selecting on current Form
  setFormDataMapping(elements, formik, formName, counter, index) {
    elements.forEach((row) => {
      row.forEach((item) => {
        if (
          (item.mappingDataConfig || item.populateDataConfig || item.resetMappingDataConfig) &&
          (item.displayConfig == null ||
            item.displayConfig.formDataMapOnHide == null ||
            item.displayConfig.formDataMapOnHide)
        ) {
          if (item.populateDataConfig) {
            formik.values[formName][counter][item.name] = index;
          } else if (item.resetMappingDataConfig) {
            formik.values[formName][counter][item.name] = '';
          } else {
            formik.values[formName][counter][item.name] =
              formik.values[item.mappingDataConfig.dataSource][index][item.name];
          }
        }
      });
    });
    formik.setValues({ ...formik.values });
  }

  //Mapping the Redux data from store  to input fields and formik
  setFormReduxDataMapping = (elements, elementColor, handleChangeCheck, formik) => {
    if (elements && elementColor) {
      for (let index = 0; index < elements.length; index++) {
        let isEmpty = Object.keys(elementColor).length === 0;

        for (let index1 = 0; index1 < elements[index].length; index1++) {
          if (
            elements[index][index1].update &&
            elements[index][index1].update.reduxPath &&
            isEmpty == false &&
            handleChangeCheck == false
          ) {
            var objName = elements[index][index1].update.reduxPath;
            var key = '';
            var value = elementColor;
            var formikFieldName = '';
            objName &&
              objName.split('.').forEach((reduxPropertyName) => {
                formikFieldName = reduxPropertyName;
                value = value[reduxPropertyName];
              });
            key = elements[index][index1].update.formikPath + '.' + formikFieldName;
            formik.setFieldValue(key, value);
          }
        }
      }
    }
  };

  //Mapping the Redux data from store  to input fields and formik
  dataMappingFromRedux = (elements, dataLayout, handleChangeCheck, formik) => {
    if (elements && elements.length > 0 && Object.keys(dataLayout).length > 0) {
      elements.forEach((element, indexElement) => {
        if (element && element.length > 0) {
          element.forEach((innerElement, indexInner) => {
            const reduxPath = innerElement?.update?.reduxPath || '';
            let value = dataLayout;
            let formikFieldName = '';
            let key = '';
            const pascalCaseSkipArray = innerElement?.update?.pascalCaseSkip;

            if (reduxPath && Array.isArray(reduxPath)) {
              let tempValue = '';
              reduxPath.forEach((eachPathValue) => {
                value = dataLayout;
                let redexKey = '';
                eachPathValue &&
                  eachPathValue.split('.').forEach((reduxPropertyName) => {
                    formikFieldName = reduxPropertyName;

                    value = value && value?.[reduxPropertyName];

                    redexKey = reduxPropertyName;
                  });
                if (value) {
                  if (!pascalCaseSkipArray?.includes(redexKey)) {
                    value = formatHelper.toPascalCase(value);
                  } else {
                  }
                  tempValue += value + ' ';
                }
              });
              if (tempValue) {
                value = tempValue;
              }
              key = innerElement?.update?.formikPath;
            } else {
              reduxPath &&
                reduxPath.split('.').forEach((reduxPropertyName) => {
                  formikFieldName = reduxPropertyName;
                  let redexKey = reduxPropertyName;
                  if (Array.isArray(value)) {
                    value = value[0]?.[reduxPropertyName];
                    // if (!pascalCaseSkipArray?.includes(redexKey)) {
                    //   value = formatHelper.toPascalCase(value);
                    // }
                  } else {
                    value = (value && value?.[reduxPropertyName]) || '';

                    if (
                      value &&
                      typeof value !== 'object' &&
                      value.constructor !== Object &&
                      typeof value === 'string' &&
                      typeof value === 'boolean'
                    ) {
                      if (!pascalCaseSkipArray?.includes(redexKey)) {
                        value = formatHelper.toPascalCase(value);
                      }
                    }
                  }
                });
              key = innerElement?.update?.formikPath + '.' + formikFieldName;
            }
            if (
              innerElement &&
              innerElement?.update &&
              innerElement?.update?.formikPath &&
              formikFieldName &&
              value &&
              !isObject(value)
            ) {
              formik.setFieldValue(key, value);
            }

            if (innerElement?.mapping) {
              innerElement.value = !isObject(value) ? value : '';
              if (
                value === undefined ||
                (value === '' && !innerElement?.modal) ||
                value === 'meUndefined' ||
                value === null
              ) {
                innerElement.disabled = false;
                innerElement.value = '';

                if (!innerElement?.editable) {
                  innerElement.type = 'readOnly';
                }
                if (innerElement?.edit) {
                  innerElement.type = 'text';
                }
              } else if (!innerElement?.modal) {
                //code to edit the field
                if (innerElement?.edit) {
                  innerElement.type = 'text';
                  // innerElement.disabled = false;
                } else {
                  innerElement.type = 'readOnly';
                  innerElement.disabled = false;
                }
                // innerElement.type = 'readOnly';
              }
            }

            formik.setFieldValue(key, value);
          });
        }
      });
    }
  };

  //set read only field value
  setReadOnlyValueMapping = (elements, formik) => {
    for (let index = 0; index < elements?.length; index++) {
      for (let index1 = 0; index1 < elements[index]?.length; index1++) {
        var key = '';
        var value = '';
        if (elements[index][index1].getValuesFrom && elements[index][index1].formikPath) {
          let elementName = elements[index][index1].name;
          let elementNameFinal = elementName.replace('Value' + '');
          value =
            formik.values[elements[index][index1].formikPath][
              elements[index][index1].getValuesFrom
            ];
          key = elements[index][index1].formikPath + '.' + elementNameFinal;
          formik.setFieldValue(key, value);
          elements[index][index1].value = value;
        }
      }
    }
  };

  //User already entered data (from other Form), is removed from configured field while unselecting on current Form
  clearFormDataMapping(elements, dataConfig, formik, formName, counter) {
    if (formik.values[formName][counter][dataConfig.dataField] === '') {
      return null;
    }
    elements.forEach((row) => {
      row.forEach((item) => {
        if (
          (item.mappingDataConfig || item.populateDataConfig || item.resetMappingDataConfig) &&
          (item.displayConfig == null ||
            item.displayConfig.formDataMapOnHide == null ||
            item.displayConfig.formDataMapOnHide)
        ) {
          if (item.resetMappingDataConfig) {
            formik.values[formName][counter][item.name] = true;
          } else {
            formik.values[formName][counter][item.name] = '';
          }
        }
      });
    });
    formik.setValues({ ...formik.values });
  }
  //Check configuration whether to show/hide element
  hideElement(element, formik, formName, counter, isMultiple, valuesArray = []) {
    if(element.label =="Continue to Next Product" && formik?.values?.CoverageSelection?.hideDescription == true &&formik?.values?.CoverageSelection?.hideOptions1 == true && formik?.values?.CoverageSelection?.hideTableCoverage == true ){
      return
    }
    /* To apply element display property in single and multi form*/
    let hideElementFlag = false;
    if (isMultiple && element?.displayConfig?.field) {
      if (
        (formik && formik.values[formName][counter][element.displayConfig.field]) ===
        element.displayConfig.show
      ) {
        hideElementFlag = true;
      }
    } else if (element?.displayConfig?.field) {
    
      //check for displayconfig
      if (
        (formik && formik.values[formName][element?.displayConfig?.field]) ===
        element.displayConfig.show
      ) {
        hideElementFlag = true;
      }
    } else if (element?.displayConfig?.validation) {
      /* Based on valuesArray length and condtion display of perticular element is dertermined */
      if (
        valuesArray.length > 0 &&
        eval(`${valuesArray.length} ${element.displayConfig.validation.condition}`)
      ) {
        hideElementFlag = element.displayConfig.show;
      }
    } else if (element?.hideElement) {
      hideElementFlag = true;
    }

    return hideElementFlag;
  }
  //Generate data list from data object
  generateDataList(dataObject, dataConfig) {
    let dataList = [];
    let dataCollectionList = dataObject.values[dataConfig.dataSource];
    if (dataCollectionList && Array.isArray(dataCollectionList)) {
      dataList = dataCollectionList.map((data, index) => {
        return { value: index, text: dataConfig.dataFormat ? eval(dataConfig.dataFormat) : data };
      });
    }
    return dataList;
  }

  // handleChange (props, formName, isMultiple){
  //     if (!isMultiple && typeof props.setSkipAndGo == 'function') {
  //       props.setSkipAndGo((prevSkipAndGo) => {
  //         if (!prevSkipAndGo.includes(formName)) {
  //           prevSkipAndGo.push(formName);
  //           dispatch(validationTriggered());
  //         }
  //         return prevSkipAndGo;
  //       });
  //     }
  // };

  // To get options dynamically based on mapper
  getOptions(mapperObject, reduxObject) {
    let options = [];
    mapperObject.forEach((currentSection) => {
      let resultObjects =
        (currentSection['takingDateform'] && reduxObject[currentSection['takingDateform']]) ||
        reduxObject;
      if (Array.isArray(resultObjects)) {
        resultObjects.forEach((currentObject) => {
          let value = eval(currentSection['value']);
          let text = eval(currentSection['text']);
          options.push({
            value: value,
            text: text,
          });
        });
      } else {
        let currentObject = resultObjects;
        options.push({
          value: eval(currentSection['value']),
          text: eval(currentSection['text']),
        });
      }
    });

    return options;
  }
  // To get status using date
  getSatusUsingDate(sourceElements, element) {
    let checkValidDate = (dateValue) => {
      return dateValue instanceof Date;
    };
    let firstValue = (sourceElements[0] && new Date(sourceElements[0])) || '';
    let secondValue = (sourceElements[1] && new Date(sourceElements[1])) || '';

    if (sourceElements.length > 0 && checkValidDate(firstValue) && checkValidDate(secondValue)) {
      let rules = element.valueConfig.conditions;
      for (let i = 0; i < rules.length; i++) {
        if (eval(`${'firstValue'} ${rules[i].rule} ${'secondValue'}`)) {
          return rules[i].value;
        }
      }
    }
    return '';
  }

  // to get values from existing object
  getValue(mapperObject, reduxObject) {
    let currentObject =
      (mapperObject['takingDateform'] && reduxObject[mapperObject['takingDateform']]) ||
      reduxObject;
    let value = eval(mapperObject['value']) || '';

    return value;
  }
  dateDiff(fromDate, ToDate) {
    var date1 = new Date(fromDate);
    var date2 = new Date(ToDate);
    var diffDays = parseInt((date2 - date1) / (1000 * 60 * 60 * 24), 10);
    return diffDays;
  }
  getDays(givenDate) {
    var currentDate = new Date();
    let dateDiffs = this.dateDiff(currentDate, givenDate);
    if (dateDiffs < 0) {
      dateDiffs = 0;
    }
    return dateDiffs + ' days remaining';
  }
  //Execute the template string in variable
  //props is a string or template string Example- "this.data.address" /  "${this.data.address ? `${this.data.address}, ` : ''}""
  //data is an object Example- {address: "abc", city:"", zipCode:""}
  eValCustom(props, data) {
    const dataObject = { data: data };
    let getTemplateValue = function (props, dataObject) {
      if (props.includes('$') === false) {
        props = '${' + props + '}';
      }
      return new Function('return `' + props + '`;').call(dataObject);
    };
    return getTemplateValue(props, dataObject);
  }
  //Replacement to JAVA eval function
  //props is a string or ternary operator string with semicolon separator Example- "address" or  "address ? 'address, ' : ''; city ? 'city ':''"
  //data is an object Example- {address: "abc", city:"Bristol", zipCode:"12345"}
  eVal(props, data) {
    data = data ? data : {};
    props = props ? props : '';
    let eValue = '';
    if (props.includes('?')) {
      let elements = props.split(';');
      elements.forEach((itemElement) => {
        if (itemElement) {
          let itemProps = itemElement.split('?');
          if (itemProps.length >= 2) {
            let dataProps = itemProps[1].split(':');
            if (dataProps.length >= 2) {
              let prop = itemProps[0].replaceAll(' ', '');
              eValue += data[prop]
                ? data[prop] +
                  dataProps[0]
                    .replace(prop, '')
                    .replace(' ', '')
                    .replaceAll("'", '')
                    .replace(' ', '')
                : dataProps[1];
            }
          }
        }
      });
    } else {
      eValue = data[props];
    }
    return eValue ? eValue : '';
  }

  // element for API response
  // index to differnciate and identify list
  dynamicAttributeMapping(element, index) {
    switch (element.fieldName) {
      case 'aSPCB_AdditionalData_Desc_Integer':
        return {
          type: 'text',
          name: `${index}${element.fieldTempName}`,
          label: `${element.fieldName}`,
          validations: {},
          placement: 'col-md-6 col-12',
          accordingDisplay: true,
        };
      case 'boolean':
        return {
          type: 'text',
          name: `${index}${element.fieldTempName}`,
          label: `${element.fieldName}`,
          validations: {},
          placement: 'col-md-6 col-12',
          accordingDisplay: true,
        };
      default:
        return {
          type: 'text',
          name: `${index}${element.fieldTempName}`,
          label: `${element.fieldName}`,
          validations: {},
          placement: 'col-md-6 col-12',
          accordingDisplay: true,
        };
    }
  }

  dateSort(srcArray, sortKey) {
    return srcArray.sort((a, b) => {
      return new Date(b[sortKey]) - new Date(a[sortKey]);
    });
  }
  hideOnloadElements(formik, props, element) {
    let value = '';
    let valArray = element?.displayConfig?.validationCheckElement;

    for (let i = 0; i < valArray?.length; i++) {
      value = valArray[i];
    }
    value = eval(value);
    if (value && element?.displayConfig?.checkValues) {
      element.hidden = true;
      return element.hidden;
    }
  }

  //Show Toggle Elements
  showToggleElements(formik, props, element) {
    let validateField = element?.displayConfig?.validateField;
    let validationCheckElement = element?.displayConfig?.validationCheckElement;
    let value1 = formik?.values?.EmployeeProfile?.alternateAddress;

    for (let i = 0; i < validateField?.length; i++) {
      const validationItem = validateField[i];
      if (formik.errors?.[props.formName]?.[validationItem]) {
        formik.setTouched({
          ...formik.touched,
          [props.formName]: {
            ...formik.touched[props.formName],
            ...element.displayConfig?.renderElements,
          },
        });
        return;
      }
    }
    formik.setValues({
      ...formik.values,
      [props.formName]: {
        ...formik.values[props.formName],
        ...element.displayConfig?.valueUpdate,
      },
    });
  }

  //Making the api call sequentially by providing the response of previous api payload to next api configured through elements in middleware
  createPayload(urlProp, formik, currentReduxState, respArray) {
    let reduxValue = {};
    let reduxObj = {};

    urlProp?.payload?.forEach((element, index, array) => {
      if (element?.payloadType == 'evalString') {
        let key = element?.payloadKey;

        reduxValue = eval(element?.payloadValue);
        if (key) {
          reduxObj = { ...reduxObj, [key]: reduxValue };
        }
      } else if (element?.payloadType == 'evalObject') {
        element?.payloadValue?.forEach((element, index, array) => {
          reduxValue = eval(element?.reduxValue);
          let key = element?.reduxKey;
          reduxObj = { ...reduxObj, [key]: reduxValue };
        });
      }
    });
    return reduxObj;
  }

  async sendRequest(urlProp, formik, currentReduxState, respArray) {
    let resp = {};
    const payload = this.createPayload(urlProp, formik, currentReduxState, respArray);

    await http
      .post(appConfig.SSP_MID_URL + urlProp?.url, {
        payload: payload,
      })

      .then((response) => {
        resp = response;
        respArray.push(response.data);
        return response;
      })
      .catch((err) => {
        console.error(err);
      });
    return resp;
  }

  async apiCall(formik = {}, props, element, currentReduxState, setResponsePayload) {
    let respArray = [];
    for (let eleInd = 0; eleInd < element?.apiCallURL?.length; eleInd++) {
      const urlProp = element?.apiCallURL[eleInd];
      try {
        await this.sendRequest(urlProp, formik, currentReduxState, respArray);
        // const response = await this.sendRequest(urlProp, formik, currentReduxState, respArray);

        if (eleInd == element?.apiCallURL.length - 1) {
          // setResponsePayload(respArray);
          // const response = await this.sendRequest(urlProp, formik, currentReduxState, respArray);
          // }else if ( response && response.status && response.status === 200) {
          setResponsePayload(respArray);
        }
      } catch (error) {
        console.log('API error: ', error);
      }
    }
  }

  //making the api call
  apiCallArray(
    formik,
    props,
    element,
    loggedUserEntity,
    SearchGBPForLegalEntity,
    formName,
    currentReduxState,
    storePayload = false,
    setResponsePayload = () => {}
  ) {
    let edit = props.formik.values.edit;
    let formikValue = formik.values[formName][element.assignValueTo];
    const sendRequest = async () => {
      const resp = await http
        .post(
          // appConfig.SSP_MID_URL + (formikValue ? element.apiCallURL[0] : element.apiCallURL[1]),
          // appConfig.SSP_MID_URL + (formikValue ? element.apiCallURL[0] : element.apiCallURL[1]),
          // appConfig.SSP_MID_URL + (formikValue ? element.apiCallURL[0] : element.apiCallURL[1]),
          // appConfig.SSP_MID_URL + (formikValue ? element.apiCallURL[1] : element.apiCallURL[0]),
          appConfig.SSP_MID_URL + element.apiCallURL[0],

          {
            data: formik.values,
            loggedUserEntity,
            SearchGBPForLegalEntity,
            currentReduxState,
          }
        )
        .then((resp) => {
          if (storePayload) {
            setResponsePayload(resp);
          }
          let value = '';
          if (element.expression) {
            value = eval(element.expression);
          }
          let key = props.formName + '.' + element.assignValueTo;
          formik.setFieldValue(key, value);
        });
    };

    try {
      sendRequest();
    } catch (error) {
      console.log('API error1: ', error);
    }
  }

  //populate value on check box click
  populateValues(element, formik, formName, props, checked, formikInRedux, data) {
    let tempFormik = formik;
    let formikKeyElements = element.populateValue.to;
    let formikKeyValues = element.populateValue.from;
    formikKeyElements.forEach((key, index) => {
      // const value =
      //   formik.values[element.populateValue.formName][formikKeyValues[index]] ||
      //   formikInRedux[formikKeyValues[index]];
      const value = Object.keys(data).length > 0 ? data[formikKeyValues[index]] : formikInRedux[formikKeyValues[index]];
      if (checked == 'true') {
        if (value) formik.setFieldValue(key, value);
        else
          formik.setFieldValue(
            key,
            tempFormik.values[element.populateValue.formName][formikKeyValues[index]]
          );
      } else if (checked == 'false') {
        formik.setFieldValue(key, '');
      }
    });
    return Object.keys(data).length > 0 ? data : formikInRedux ;
    // return formik.values[element.populateValue.formName] || formikInRedux;
  }

  //Code to make the checkbox true/false based on checing in configuration

  updatingCheckBox(element, formik, formName, props, checked, formikInRedux) {
    let formikKeyValues = element.populateCheckBoxValue.from;
    if (checked == 'false') {
      let key = formName + '.' + 'validationChecking';
      let value = "true";
      formik.setFieldValue(key, value);
    } else {
      for (let i = 0; i < formikKeyValues.length; i++) {
        const value = formik.values[element.populateCheckBoxValue.formName][formikKeyValues[i]];
        if (element.name != formikKeyValues[i]) {
          if (value == false) {
            let key = formName + '.' + 'validationChecking';
            let value = "true";
            formik.setFieldValue(key, value);
            break;
          } else {
            let key = formName + '.' + 'validationChecking';
            let value = "";
            formik.setFieldValue(key, value);
          }
        } else {
          let key = formName + '.' + 'validationChecking';
          let value = "";
          formik.setFieldValue(key, value);
        }
      }
    }
  }

  //Check configuration whether to show/hide element
  //  enableElement(element, formik, formName, counter, isMultiple, valuesArray = []) {
  //   /* To apply element display property in single and multi form*/

  //   if (element?.enableElement) {

  //     let  style = element?.enableElement?.elementStyle
  //     return style;
  //   }

  // }

  //Update the field and formik value when options are checked
  updateReadOnly(value, element, formik, formName, props) {
    let optionKey = formName + '.' + element.updateValueTo;

    formik.setFieldValue(optionKey, value);
  }
}

export default ServiceHelper;
