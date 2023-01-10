import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';

import { useSelector } from 'react-redux';
import './styles.css';
import {reduxConstants} from '../../../Common/Constants/index';
import ServiceHelper from '../../../App/Utils/Helper/MappingHelper';

const Label = (props) => {
  const serviceHelper = new ServiceHelper();
  let loggedUserEntity = useSelector((store) => eval(reduxConstants.GetLoggedUserLegalEntity.uiPath)) || {};
  const { element, value,hidden } = props;
  //const style = (element.config && element.config.style) || {};

  const [displayValue, setDisplayValue] = useState(value || element.value || '');
  useEffect(() => {
    // getting values for existing response

    if (props.element && props.element.valueConfig) {
      let redObj = eval(props.element.valueConfig.reduxObject) || {};
      let currentDispalyValue = serviceHelper.getValue(
        props.element.valueConfig.mapperObject,
        redObj
      );
      let value = currentDispalyValue; 


      if(props.element.appendValue && value) {
        let displayVal = element.appendValue + value;
        setDisplayValue(displayVal);
      }else {
        setDisplayValue(currentDispalyValue);
      }
    }
  }, [props.element, loggedUserEntity]);

  useEffect(() => {
    // getting values for existing response
    let value = props.value;
    if(element.appendValue && value) {
      setDisplayValue(eval(element.appendValue));
    }
    else if (value) {
      
      setDisplayValue(value);
    } else if (element.value){
      
      setDisplayValue(element.value);
    } 
  }, [props.value, element]);
  let currentStyle = (element.config && element.config.style) || {};

  return props.element && props.element.hasSubtitle ? ( 
    <p style={currentStyle} className={`${element.config && element.config.className}`}>
      {displayValue}
      <span className='px-2 font-weight-normal'>{props.element.subtitle || ''}</span>
    </p>
  ) : (
    <span style={currentStyle} className={`${element.config && element.config.className}`}>
      {' '}
     {/* {} /*changed below line to fix display value error*/} 
      {/* {(!hidden)&& {displayValue}} */}
       { displayValue }
    </span>
  );
};

Label.propTypes = {
  id: PropTypes.string,
  name: PropTypes.string,
  label: PropTypes.string,
  hidden: PropTypes.bool,
};
Label.defaultProps = {
  className: '',
};

export default Label;
