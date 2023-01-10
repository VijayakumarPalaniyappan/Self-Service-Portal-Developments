import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import './styles.css';
import ServiceHelper from '../../../App/Utils/Helper/MappingHelper';
import { useSelector, useDispatch } from 'react-redux';
import { reduxConstants } from '../../../Common/Constants/index';
import {
  STORE_COUNTRY,
  STORE_LINE2,
  STORE_STATE,
  STORE_EDIT_STATE,
} from '../../../Store/Slices/HideShowRow';

const Select = (props) => {
  const {
    id,
    name,
    label,
    selectedValue,
    onChange,
    onBlur,
    className,
    classNameWrapper,
    disabled,
    required,
    requiredValidation,
    requiredVal,
    leftTextAddOn,
    element = {},
    multipleSelect,
    shouldHideOnCheckBox,
  } = props;

  const dispatch = useDispatch();
  const serviceHelper = new ServiceHelper();
  let loggedUserEntity =
    useSelector((store) => eval(reduxConstants.GetLoggedUserLegalEntity.uiPath)) || {};
  let { onLoadResponseList } = useSelector((storeState) => storeState.entities.response);
  const { hideEl, dependentAddress } = useSelector(
    (storeState) => storeState.hideShowRow
  );

  /** Don't float label when the selected option has no display text */
  const [focused, setFocused] = useState(false);
  let [options, setoptions] = useState([]);
  let [defaultValue, setdefaultValue] = useState(props.defaultValue);
  let addOnWrapperClass;

  /** Set initial focus based on defaultValue */
  useEffect(() => {
    if (defaultValue) {
      props.formik &&
        onChange &&
        onChange({
          target: { name: name || id, value: selectedValue ? selectedValue : defaultValue },
        });
    }
  }, [defaultValue, selectedValue]);

  useEffect(() => {
    setFocused(selectedValue ? true : false);
  }, [selectedValue]);

  // for getting options

  useEffect(() => {
    if (props.options && props.options.length > 0) {
      setoptions(props.options);
    } else {
      const { optionKind = '', optionsConfig = {} } = element || {};
      if (!element.options && optionKind === 'apiCall') {
        const { mapperObject, reduxObject } = optionsConfig;
        let reduxObj = eval(reduxObject);
        if (Object.keys(reduxObj).length > 0) {
          let options = serviceHelper.getOptions(mapperObject, reduxObj);
          if (Object.keys(options).length > 0) {
            setoptions(options);
            setdefaultValue(defaultValue);
          }
        }
      }
    }
  }, [props.element, loggedUserEntity, onLoadResponseList, props.options]);

  useEffect(() => {
    if (hideEl && id === 'DependentInformation.dependentState') {
      dispatch(STORE_STATE(selectedValue));
    
    }
  }, [hideEl, id]);

  const handleChange = (event) => {
    onChange && onChange(event);
  };

  /** Convert options to JSX elements */
  let allOptions;
  if (Object.keys(options).length > 0) {
    allOptions = options.map((option) => {
      return (
        <option value={option.value} key={option.value} {...option}>
          {option.text}
        </option>
      );
    });
  }

  const handleFocus = () => {
    setFocused(true);
  };

  const handleBlur = (event) => {
    /* fuction to handle blur event   */
    event.preventDefault();
    if (!props.selectedValue) setFocused(false);
    onBlur && onBlur(event);
  };
  let wrapperClasses = 'selectContainer';
  let classes = 'w-100 selectText ';
  if (disabled) {
    wrapperClasses += 'isDisabled ';
    classes += 'isDisabled ';
  }
  if (required) {
    classes += 'isRequired ';
  }
  wrapperClasses += classNameWrapper;
  classes += className;
  if (leftTextAddOn) {
    addOnWrapperClass = 'addOnWrapper';
    wrapperClasses = 'selectContainer';
  }
  let multipleSelectId = multipleSelect ? 'multiple' : '';
  return (
    <>
      {hideEl &&
      (
        (id === 'DependentInformation.dependentState' &&  dependentAddress.state) ||
        (id === 'DependentInformation.dependentCountry' ) 
        ) ? (
        <div className="readOnlyClass"></div> 
     
       ) : (
        <div className={addOnWrapperClass}>
          {leftTextAddOn && (
            <div className="input-group-prepend">
              <div className="input-group-text">{leftTextAddOn}</div>
            </div>
          )}
          <div className={wrapperClasses}>
            <label>
              {label} {requiredVal && label && <span>*</span>}
            </label>
            <select
              id={id || name}
              name={id || name}
              multiple={multipleSelect}
              //className={classes}
              className={
                (selectedValue && requiredValidation) || !requiredValidation
                  ? classes
                  : 'w-100 isRequired ' + classes
              }
              value={selectedValue}
              onChange={handleChange}
              onBlur={handleBlur}
              onFocus={handleFocus}
              disabled={disabled}
              onFocus={() => setFocused(true)}
              // onBlur={() => setFocused(value != null)}
            >
              <option value="" hidden disabled data-testid={name}></option>
              {allOptions}
            </select>
            {/* <label className={focused ? 'selectLabel isFocused' : 'selectLabel'}>{label}</label> */}
          </div>
        </div>
       )}
    </>
  );
};
Select.propTypes = {
  id: PropTypes.string,
  name: PropTypes.string,
  selectedValue: PropTypes.string,
  defaultValue: PropTypes.string,
  options: PropTypes.arrayOf(PropTypes.shape({ value: PropTypes.string, text: PropTypes.string })),
};
Select.defaultProps = {
  options: [],
  className: '',
  classNameWrapper: '',
  defaultValue: null,
};

export default Select;
