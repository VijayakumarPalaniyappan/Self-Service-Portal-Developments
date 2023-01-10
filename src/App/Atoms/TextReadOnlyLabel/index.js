import React, { useState, useEffect } from 'react';
import PasswordStrengthBar from 'react-password-strength-bar';
import Icon from '../Icon';
import PropTypes from 'prop-types';
import Tile from '../Tile';
import FormatHelper from '../../Utils/Helper/FormatHelper';
import StrengthMeter from '../../Utils/Helper/StrengthMeter';
import './styles.css';
/*This atom is created to display the information which contains a static text(label), option values to display, option values(values) selected from a different field */
const TextReadOnlyLabel = (props) => {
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
    hideElement,

    requiredValidation,
    errorFound,
    placeholder,
    element,
    type,
    disabled,
    formik,
    tile,
    tileInfo,
    content,
    optionValues,
    format,
    valueStyle
  } = props;

  let required =
    element?.validations?.string?.required ||
    element?.validations?.string?.validationRequiredOnTrue;

  const { layout } = content || {};
  const [focus, setFocused] = useState(false);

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
    props.parentInputAction && props.parentInputAction(event, formik.values);
  };
  const handleBlur = (event) => {
    event.preventDefault();
    props.parentInputBlurAction &&
      element.apiCallOnBlur &&
      props.parentInputBlurAction(event, formik.values, formik);
    if (!props.value) setFocused(false);
    onBlur && onBlur(event);
  };

  let classes = disabled ? `elementDisabled ${className}` : className;
  let additionalClasses = hideElement ? 'hideElement' : classNameWrapper;
  return (
    <div className={'labelClass' + ' ' + additionalClasses} >
      <div>
        {label} {value.indexOf('@') > 0 ? optionValues[0] : optionValues[1]} <span  style={valueStyle}>{value}</span>
      </div>
    </div>
  );
};
TextReadOnlyLabel.propTypes = {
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
TextReadOnlyLabel.defaultProps = {
  value: '',
  hidden: false,
  className: '',
  classNameWrapper: '',
  type: 'text',
  required: false,
  defaultValue: null,
};

export default TextReadOnlyLabel;
