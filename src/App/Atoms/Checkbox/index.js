import React from 'react';
import { useState } from 'react';
import { SELECTED_PRODUCT_LIST } from '../../../Store/Slices/Process';
import { SELECTED_PRODUCT_CHECKBOX } from '../../../Store/Slices/Process';
import { DISABLE_PRODUCT_SELECTION } from '../../../Store/Slices/DisableButton';
import { useDispatch, useSelector } from 'react-redux';
import PropTypes from 'prop-types';
import { useEffect } from 'react';
import './styles.css';
import { HIDE_ROW, HIDE_FIELDS } from '../../../Store/Slices/HideShowRow';
import { getValues } from '../../Utils/Helper/ValidationHelper';
import { SET_WAIVE_COVERAGE } from '../../../Store/Slices/InsuredInfo';
import {
  HIDE_CONTINUE_BUTTON,
  HIDE_BACK_BUTTON,
} from '../../../Store/Slices/StepForm';

const Checkbox = (props) => {
  const {
    id,
    name,
    label,
    element,
    checked,
    value,
    onChange,
    className,
    visibility,
    hidden,
    selectBlock,
    classNameWrapper,
    disabled,
    additionalCheck,
    elementStyle={},
    isForInsuredWaive=false,
    hideElement,
    ...rest
  } = props;

  const dispatch = useDispatch();
  const [productSelected, setProductSelected] = useState([]);
  //Get the count of displaying products
  const productList = useSelector(
    (storeState) => storeState?.process?.enrollmentProcess[0]?.[1]?._Result
  );
  const selectedProductList = useSelector((storeState) => storeState?.process?.selectedProductList);
  //get the checkbox values form redux
  const checkboxValuesFromRedux = useSelector(
    (storeState) => storeState?.process?.enrollmentUIProcess[0]
  );

  const { waiveInsureCoverage=false} = useSelector((storeState) => storeState.insuredInfo);
//   useEffect(() => {
//   if (
//     name === 'CoverageSelection.hideDescription' 
   
//   ) {
//     if(value == true){
//       // dispatch(HIDE_CONTINUE_BUTTON({ hideContinueBtn: true }));
//       dispatch(HIDE_CONTINUE_BUTTON({ hideContinueBtn: false }));

//     }
//   }
// }, [name === 'CoverageSelection.hideDescription' ]);

  //To get linear values 
  const linearValue = useSelector(
    (storeState) =>
      storeState?.entities?.response?.onLoadResponseList?.Linear?.linearNonLinear?.linearValue);
  let linearCheckValue;
  linearCheckValue = getValues(linearValue);
  if (linearCheckValue) {
    dispatch(DISABLE_PRODUCT_SELECTION({ disabled: false }));
  } 
 

  var checkboxeList = [];
  useEffect(() => {
    if (linearCheckValue){
      dispatch(SELECTED_PRODUCT_LIST(productList));
    }
    if (additionalCheck) {
      //New missed code
      if (linearCheckValue){
        dispatch(SELECTED_PRODUCT_LIST(productList));
      }
      const myTimeout = setTimeout(() => {
        checkboxeList = document.querySelectorAll('input[type="checkbox"]');
        for (var i = 0; i < checkboxeList?.length; i++) {
          if (checkboxeList[i].id == '') {
            continue;
          }
          let reduxValue = false;

          for (let j = 0; j < checkboxValuesFromRedux?.length; j++) {
            const reduxKey = checkboxValuesFromRedux[j];
            if (checkboxeList[i].id == Object.keys(reduxKey)[0]) {
              reduxValue = reduxKey[checkboxeList[i].id];
              break;
            }
          }
          // checkboxeList[i].checked = reduxValue;
          checkboxeList[i].checked = linearCheckValue ? true : reduxValue;
        }
      }, 100);
    }
  }, []);

  //To get the index to delete the object
  const getProductIndexToDelete = (arrayToCheck, buidToCheck) => {
    let len = arrayToCheck?.length;
    for (let index = 0; index < len; index++) {
      const element = arrayToCheck[index];
      if (element?.bUID == buidToCheck) {
        return index;
      }
    }
    return -1;
  };
  //To get the current selected object
  const getSelectedObject = (productList, idToSelect) => {
    for (let i = 0; i < productList?.length; i++) {
      const element = productList[i];
      let buid = element?.bUID;
      if (buid == idToSelect) {
        return element;
      }
    }
    return null;
  };
  let isChecked;
  //Handle change function
  const handleChange = async (event) => {
    onChange && onChange(event);
    if(!isForInsuredWaive){
    if (event.target.id == 'selectAllproducts') {
      var checkboxes = document.querySelectorAll('input[type="checkbox"]');
      const checkboxArray = [];
      if (event.target.checked == true) {
        for (var i = 0; i < checkboxes.length; i++) {
          if (checkboxes[i].id == 'selectAllproducts') {
            checkboxArray.push({ selectAllproducts: true });
            dispatch(DISABLE_PRODUCT_SELECTION({ disabled: false }));
          } else {
            let obj = {};
            obj[checkboxes[i].id] = true;
            const idTmp = checkboxes[i].id;
            checkboxArray.push(obj);
          }
        }
        dispatch(SELECTED_PRODUCT_LIST(productList));
        dispatch(SELECTED_PRODUCT_CHECKBOX(checkboxArray));
      } else if (event.target.checked == false) {
        dispatch(DISABLE_PRODUCT_SELECTION({ disabled: true }));
        for (var i = 0; i < checkboxes.length; i++) {
          if (checkboxes[i].id == 'selectAllproducts') {
            checkboxArray.push({ selectAllproducts: false });
          } else {
            const idTmp = checkboxes[i].id;
            let obj = {};
            obj[checkboxes[i].id] = false;
            checkboxArray.push(obj);
          }
        }
        setProductSelected([]);
        dispatch(SELECTED_PRODUCT_LIST([]));
        dispatch(SELECTED_PRODUCT_CHECKBOX(checkboxArray));
      }
      for (var i = 0; i < checkboxes.length; i++) {
        if (checkboxes[i].id != 'selectAllproducts') {
          checkboxes[i].checked = checkboxes[0].checked;
        }
      }
    }
    //To uncheck select all when other checkbox is unselected
    else {
      let indexToDelete = getProductIndexToDelete(selectedProductList, name);
      if (indexToDelete >= 0) {
        // checkbox is unselected so delete it from array
        let selectedProductListTempArr = [...selectedProductList];
        selectedProductListTempArr.splice(indexToDelete, 1);
        dispatch(SELECTED_PRODUCT_LIST(selectedProductListTempArr));
        var allCheckbox = document.querySelectorAll('input[type="checkbox"]');
        allCheckbox[0].checked = false;
        const newArrayToUpdate = [];
        for (let i = 0; i < checkboxValuesFromRedux?.length; i++) {
          if (Object.keys(checkboxValuesFromRedux[i])[0] == 'selectAllproducts') {
            continue;
          } else if (name != Object.keys(checkboxValuesFromRedux[i])[0]) {
            newArrayToUpdate.push(checkboxValuesFromRedux[i]);
          }
        }
        let obj = {};
        obj[name] = false;
        newArrayToUpdate.push(obj);
        newArrayToUpdate.push({ selectAllproducts: false });
        let atleastOneCheckBoxSelected = true;
        for (var i = 0; i < allCheckbox.length; i++) {
          if (allCheckbox[i].checked == true) {
            atleastOneCheckBoxSelected = false;
            break;
          }
        }
        dispatch(DISABLE_PRODUCT_SELECTION({ disabled: atleastOneCheckBoxSelected }));

        dispatch(SELECTED_PRODUCT_CHECKBOX(newArrayToUpdate));
      } else {
        // checkbox is selected so adding it to array
        let currentSelectedProductObj = await getSelectedObject(productList, event.target.id);
        if (event.target.value == 'on') {
        }
        let temp = [...selectedProductList, currentSelectedProductObj];
        setProductSelected(temp); // update the state
        dispatch(SELECTED_PRODUCT_LIST([...temp]));
        // dispatch(SELECTED_PRODUCT_CHECKBOX([true, true]));
        const newArrayToUpdate = [];
        for (let i = 0; i < checkboxValuesFromRedux?.length; i++) {
          if (name != Object.keys(checkboxValuesFromRedux[i])[0]) {
            newArrayToUpdate.push(checkboxValuesFromRedux[i]);
          }
        }
        let obj = {};
        obj[name] = true;
        newArrayToUpdate.push(obj);
        dispatch(DISABLE_PRODUCT_SELECTION({ disabled: false }));
        dispatch(SELECTED_PRODUCT_CHECKBOX(newArrayToUpdate));
      }
    }
    isChecked = event.target.checked;
    // if (name === "DependentInformation.liveInSameAddress" ) {
    //   if ( element && element.populateValue && element.populateValue.hiddenValues) {
    //     if ( isChecked ) {
    //       dispatch(HIDE_FIELDS(element.populateValue.hiddenValues));
    //     } else {
    //       dispatch(HIDE_FIELDS([]));
    //     }
    //   }
    //   dispatch(HIDE_ROW(isChecked))
    // }
  }
  else dispatch(SET_WAIVE_COVERAGE());
  };

  const styles = {
    width: '1.25rem',
    height: '1.25rem',
    borderRadius: '.25rem',
    border: '0.0625rem solid #ccc',
    backgroundColor: '#fff',
  };
  let additionalClasses = hideElement ? 'hideElement' : ``;
  return (
    <div style={elementStyle || ''} className= {additionalClasses ? additionalClasses:''}>
      {additionalCheck && (
        <div className={additionalClasses ? additionalClasses :'checkboxContainer ' + classNameWrapper} hidden={hidden}>
          {/* {value === true ||value == true|| checked === true || checked == "checked"? ( */}
          {value === true || checked === true ? (
            <input
              name={name || id}
              id={id}
              visibility={visibility}
              hidden={hidden}
              type="checkbox"
              // checked="checked"
              checked={checked} //product selection will work
              // checked={ additionalCheck ? {checked}:"checked" }
              // onClick={setAllCheckboxes(name, value)}
              onChange={handleChange}
              className={'regularCheckbox' + className}
              style={styles}
              disabled={linearCheckValue == true ? true :  disabled }
              {...rest}
            />
          ) : (
            <input
              name={name || id}
              id={id}
              type="checkbox"
              checked={checked} //product selection will work
              onChange={handleChange}
              disabled={linearCheckValue == true ? true : disabled}
              // onClick={setAllCheckboxes(name, value)}
              className={'regularCheckbox' + className}
              style={styles}
              {...rest}
            />
          )}

          <label
            className={
              value
                ? 'checkboxLabel form-check-label checked text-wrap'
                : 'form-check-label checkboxLabel text-wrap'
            }
            htmlFor={name || id}
          >
            {label}
          </label>
        </div>
      )}

      {!additionalCheck && (
        <div className={additionalClasses ? additionalClasses :'checkboxContainer ' + classNameWrapper} hidden={hidden}>
          {/* {value === true ||value == true|| checked === true || checked == "checked"? ( */}
          {value === true || checked === true ? (
            <input
              name={name || id}
              id={id}
              visibility={visibility}
              hidden={hidden}
              type="checkbox"
              checked="checked"
              // checked={checked} //product selection will work
              // checked={ additionalCheck ? {checked}:"checked" }
              // onClick={setAllCheckboxes(name, value)}
              onChange={handleChange}
              className={'regularCheckbox' + className}
              style={styles}
              disabled={disabled}
              {...rest}
            />
          ) : (
            <input
              name={name || id}
              id={id}
              type="checkbox"
              // checked={ (additionalCheck&& value==undefined) ? {checked}:"" }
              // checked=""
              checked={name==='CoverageSelection.waiveCoverage' ? waiveInsureCoverage: ''}

              // checked={checked} //product selection will work
              onChange={handleChange}
              disabled={disabled}
              // onClick={setAllCheckboxes(name, value)}
              className={'regularCheckbox' + className}
              style={styles}
              {...rest}
            />
          )}

          <label
            className={
              value
                ? 'checkboxLabel form-check-label checked text-wrap'
                : 'form-check-label checkboxLabel text-wrap'
            }
            htmlFor={name || id}
          >
            {label}
          </label>
        </div>
      )}
    </div>
  );
};
Checkbox.propTypes = {
  id: PropTypes.string,
  name: PropTypes.string,
  label: PropTypes.string,
  value: PropTypes.bool,
  visibility: PropTypes.string,
  hidden: PropTypes.bool,
  onChange: PropTypes.func,
  className: PropTypes.string,
  hidden: PropTypes.string,
  disabled: PropTypes.bool,
};
Checkbox.defaultProps = {
  className: '',
  classNameWrapper: '',
};

export default Checkbox;
