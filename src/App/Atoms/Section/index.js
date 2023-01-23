import React, { useState, useEffect } from 'react';
import Icon from '../Icon';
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

  // var text = value.split(".");
  // var str = text.join('.</br>');

  const handleBlur = (event) => {
    event.preventDefault();
    if (!props.value) setFocused(false);
    onBlur && onBlur(event);
  };
  let classes = disabled ? `elementDisabled ${className}` : className
  return (
    <div className={'floatingLabel pb-3 py-0 pt-0 mt-0 displayContent ' + classNameWrapper + additionalClasses} hidden={hidden}>
      {/* <textarea
        id={id || name}
        name={name || id}
        onChange={handleChange}
        type={type}
        onBlur={handleBlur}
        onFocus={handleFocus}        
        value={value}
        rows="10"
        cols="50"
        required={required}
        disabled = {disabled  }
        // style="background-color: #F4F4F4"
        // rows={rows}
        // className={classes + className}
        className={
          (value && requiredValidation) || !requiredValidation
            ? 'w-100 ' + classes
            : 'w-100 required ' + classes
        }
      /> */}
      <div className="divScroll col-12 col-md-12 scrollbar ">
     <section >
 
<h4>Disclosure Statement</h4>
{value.map((text, index) => (
                        // <div id="urlLink">
                        //   <a target="_blank" rel="noopener noreferrer" href={url.url}>{url.text}</a>
                        // </div>
                    
<p className='contentClass'>{text}</p>
  ))}
{/* <p>The World Wide Fund for Nature (WWF) is an international organization working on issues regarding the conservation, research and restoration of the environment, formerly named the World Wildlife Fund. WWF was founded in 1961.</p>
<p>The World Wide Fund for Nature (WWF) is an international organization working on issues regarding the conservation, research and restoration of the environment, formerly named the World Wildlife Fund. WWF was founded in 1961.</p>
<p>The World Wide Fund for Nature (WWF) is an international organization working on issues regarding the conservation, research and restoration of the environment, formerly named the World Wildlife Fund. WWF was founded in 1961.</p>
<p>The World Wide Fund for Nature (WWF) is an international organization working on issues regarding the conservation, research and restoration of the environment, formerly named the World Wildlife Fund. WWF was founded in 1961.</p> */}

</section>
</div>

<section>
{/* <h2>WWF's Symbol</h2>
<p>The Panda has become the symbol of WWF. The well-known panda logo of WWF originated from a panda named Chi Chi that was transferred from the Beijing Zoo to the London Zoo in the same year of the establishment of WWF.</p> */}
</section>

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
