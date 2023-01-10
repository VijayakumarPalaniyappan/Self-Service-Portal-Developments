import React, { useEffect } from 'react';
import PropTypes from 'prop-types';
import Icon from '../Icon/';
import { Styles } from './styles';
import { DISABLE_PROCESS } from '../../../Store/Slices/DisableButton';
import { useDispatch, useSelector } from 'react-redux';

// import './styles.css';

const RadioButtonGroup = (props) => {
  const {
    inputs,
    name,
    onChange,
    isRadio,
    defaultValue,
    value,
    requiredValidation,
    hidden,
    radioClassWrapper,
    radioLabel,
    labelClassName,
    required,
    hideElement,
    forRegisteration,
    style,
  } = props;
  let radioClass = isRadio ? 'radioGroup' : 'radioButtonGroup';
  const dispatch = useDispatch();
  let {codeIsEntered} = useSelector((storeState) => storeState.disableButton);

  /** disable continue button if security code not entered - for Registeration */
  forRegisteration && !codeIsEntered && dispatch(DISABLE_PROCESS({disabled: true}));

  /** Set initial focus based on defpelementoraultValue */
  useEffect(() => {
    if (defaultValue) {
      onChange && onChange({ target: { name: name, value: value ? value : defaultValue } });
    }
  }, [defaultValue, value, name, onChange]);

  const handleChange = (event) => {
    onChange && onChange(event);
  };

  const inputComponents = inputs.map((input, index) => {
    // let labelClass = (requiredValidation) ? 'isRequired ' : '';
    let labelClass = requiredValidation ? ' ' : ''; //no required color underline
    //labelClass = required ? 'required ' : '';

    if (index === 0) {
      labelClass += 'roundLeft';
    } else if (index === inputs.length - 1) {
      labelClass += 'roundRight';
    }
    const keyDate = new Date().getTime();
    let additionalClasses = hideElement ? 'hideElement' :  '';

    return (
      <>
       <div className={ additionalClasses + radioClassWrapper } hidden={hidden} style={style || {}}>
        <Styles />
        <label className={labelClass} key={input.value} hidden={hidden}>

        {/* <label className={labelClass} key={input.value} hidden={hidden} > */}
          <input
            type="radio"
            id={input.id || input.value}
            key={keyDate}
            name={name}
            hidden={hidden}
            checked={input.value === value}
            value={input.value}
            onChange={handleChange}
          />
          <span key={input.icon} >
            <Icon icon={input.icon} />
            {input.label}
          </span>
        </label>
        </div>
      </>
    );
  });

  const keyDate = new Date().getTime();
  // let additionalClasses = radioClassWrapper ? radioClassWrapper : 'pb-3';
  let additionalClasses = hideElement ? 'hideElement' : '';
  // if (!radioAdditionalClasses )
    return (
      <div className={`${radioClass} w-100 ${additionalClasses}`} key={keyDate}>
        <div className="row">
          <div className={labelClassName} hidden={hidden}>
            {radioLabel} {required && radioLabel && <span>*</span>}
          </div>
        </div>
        {inputComponents}
      </div>
    ); 
    // else
    // return (
    //   <div className={`${radioClass}  ${additionalClasses} row py-3 no-gutters `} key={keyDate}>
        
    //    {inputComponents}
    //   </div>
    // );
};
RadioButtonGroup.propTypes = {
  onChange: PropTypes.func,
  name: PropTypes.string,
  hidden: PropTypes.bool,
  //required: PropTypes.bool,
  inputs: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      value: PropTypes.string,
      icon: PropTypes.oneOfType([PropTypes.string, PropTypes.array]),
      label: PropTypes.string,
    })
  ),
};
RadioButtonGroup.defaultProps = {
  inputs: [],
  name: '',
  //required: false,
};

export default RadioButtonGroup;
