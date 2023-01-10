import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import Image from '../Image';
import moment from 'moment';
import { useSelector } from 'react-redux';
import { formatter } from '../Currency/index';

import ServiceHelper from '../../Utils/Helper/MappingHelper';
import './styles.css';
import {reduxConstants} from '../../../Common/Constants/index';

const DisplayCount = (props) => {
  const serviceHelper = new ServiceHelper();
  let {
    id,
    name,
    label,
    element,
    formik = {},
    value = '',
    hideLabel,
    image,
    config = {},
    formName,
  } = props;
  // TODO: after adding default value functionality in middleware we need to remove adding element.value
  if (!value) value = (element && element.value) || '';
  let { data: constantsList } = useSelector((storeState) => storeState.entities.constants);
  let loggedUserEntity = useSelector((store) => eval(reduxConstants.GetLoggedUserLegalEntity.uiPath)) || {};
  let { onNextResponseList } = useSelector((storeState) => storeState.entities.response);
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
      console.log(tempString);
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

  return (
    <div>
      <div className={(image && `row`) || ``}>
        {!hideLabel && (
          <>
            <label className={`${element.labelClassName || `display_count_label_header`}`} htmlFor={id}>
              {label}
            </label>
          </>
        )}
      </div>
      <div className={`row`}>
        <div className={``}>
          {image && <Image key={Math.random()} className={``} filename={image} />}
        </div>
        <div className={``}>
          {((formik.values && formik.values[id] && formik.values[id][name]) || value) && (
            <span className={`${element.contentClassName || `display_count_label_content ml-2`}`}>{displayValue}</span>
          )}
        </div>
      </div>
    </div>
  );
};
DisplayCount.propTypes = {
  id: PropTypes.string,
  name: PropTypes.string,
  label: PropTypes.string,
};
DisplayCount.defaultProps = {
  className: '',
};

export default DisplayCount;
