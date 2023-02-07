import React, { useState, useEffect } from 'react';
import Icon from '../Icon/';
import PropTypes from 'prop-types';

import './styles.css';

const TextArea = (props) => {
  const {
    id,
    name,
    label,
    value,
    defaultValue,
    onChange,
    onBlur,
    className,
    classNameWrapper,
    hidden,
    required,
    requiredValidation,
    element,
    rows,
    type,
    disabled,
    formik,
    hideElement
  } = props;

  const [focus, setFocused] = useState(false);
  let additionalClasses = hideElement ? 'hideElement' :  '';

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
    if (value) {
      setFocused(value != null);
    }
  }, [value]);

  const handleFocus = () => {
    setFocused(true);
  };

  const handleChange = (event) => {
    event.preventDefault();
    onChange && onChange(event);
    props.parentTextAreaAction && props.parentTextAreaAction(event,formik.values);
  };

 

  const handleBlur = (event) => {
    event.preventDefault();
    if (!props.value) setFocused(false);
    onBlur && onBlur(event);
  };
  let classes = disabled ? `elementDisabled ${className}` : className
  return (
    <div className={'floatingLabel pb-3 displayContent ' + classNameWrapper + additionalClasses} hidden={hidden}>
      <textarea
        id={id || name}
        name={name || id}
        onChange={handleChange}
        type={type}
        onBlur={handleBlur}
        onFocus={handleFocus}        
        value={value}
       rows ={rows}
        required={required}
        disabled = {disabled  }
        // className={classes + className}
        className={
          (value && requiredValidation) || !requiredValidation
            ? 'w-100 ' + classes
            : 'w-100 required ' + classes
        }
      />
      {label && (
        <label className={focus  ? 'isFocused' : ''} htmlFor={name || id}>
          {label}
        </label>
      )}
   
    </div>
  );
};
TextArea.propTypes = {
  id: PropTypes.string,
  name: PropTypes.string,
  label: PropTypes.string,
  value: PropTypes.any,
  onChange: PropTypes.func,
  onBlur: PropTypes.func,
  className: PropTypes.string,
  type: PropTypes.string,
  hidden: PropTypes.bool,
  required: PropTypes.bool,
  defaultValue: PropTypes.string,
};
TextArea.defaultProps = {
  value: '',
  hidden: false,
  className: '',
  classNameWrapper: '',
  type: 'text',
  required: false,
  defaultValue: null,
};

export default TextArea;
