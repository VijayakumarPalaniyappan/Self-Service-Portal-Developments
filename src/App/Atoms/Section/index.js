import React, { useState, useEffect } from 'react';
import Icon from '../Icon';
import PropTypes from 'prop-types';

import './styles.css';

const Section = (props) => {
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
    hideElement,
    link,
    linkText,
    divScroll,
    scroll
  } = props;


  const [focus, setFocused] = useState(false);
  let additionalClasses = hideElement ? 'hideElement' : '';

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
    props.parentTextAreaAction && props.parentTextAreaAction(event, formik.values);
  };

  const handleBlur = (event) => {
    event.preventDefault();
    if (!props.value) setFocused(false);
    onBlur && onBlur(event);
  };
  let classes = disabled ? `elementDisabled ${className}` : className;
  return (
    <div
      className={
        'floatingLabel pb-3 py-0 pt-0 mt-0 displayContent ' + classNameWrapper + additionalClasses
      }
      hidden={hidden}
    >
            {/* <div className={`divScroll` + 'col-12 col-md-12 scrollbar' }  > */}

      {/* <div className={`divScroll` }  > */}
      {/* <div className="divScroll  col-12 col-md-12 scrollbar "  > */}
      <div className={scroll ? "divScroll  col-12 col-md-12 scrollbar ": "nodivScroll  col-12 col-md-12 scrollbar " } >

        <section>
          <h4>Disclosure Statement</h4>
          {value.map((text, index) => (
            <div>
            <p className="contentClass">{text}</p>
            <span><p><a href={link} target="_blank">{linkText}</a></p></span>
            </div>
          ))}
        </section>
      </div>

      {label && (
        <label className={focus ? 'isFocused' : ''} htmlFor={name || id}>
          {label}
        </label>
      )}
    </div>
  );
};
Section.propTypes = {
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
Section.defaultProps = {
  value: '',
  hidden: false,
  className: '',
  classNameWrapper: '',
  type: 'text',
  required: false,
  defaultValue: null,
};

export default Section;
