import React from 'react';
import PropTypes from 'prop-types';
// import './styles.css';
import { Styles } from './styles';
import appConfig from '../../../appConfig';
import { useState, useEffect } from 'react';
import { onLoadAPI } from '../../../Store/Slices/Entities/response';
import { PRODUCT_LIST } from '../../../Store/Slices/Process';
import Loader from '../../Atoms/Loader';
import { useDispatch, useSelector } from 'react-redux';
import { reduxConstants } from '../../../Common/Constants/index';
import Elementor from '../../Cells/Form/Elementor';
import toast, { Toaster } from 'react-hot-toast';
import { HAS_ERROR } from '../../../Store/Slices/RegisterationError';
import http from '../../../Common/Services/HttpService';
import { getElements } from '../../../Store/Slices/Entities/response';

const ListElements = (props) => {
  const {
    elements,
    //allFormData,
    formik,
    formName,
    triConfig,
    constantsList,
    content,
    hideElement,
    listElements,
  } = props;
  let errorCount = 0;

  const dispatch = useDispatch();
  const a = [];
  const finalElements = [];
  const [showLoader, setShowLoader] = useState(false);
  const [loadElements, setLoadElements] = useState(false);
  const [title, setTitle] = useState('');

  // let k = listElements.elements[0][0];
  // let elementsArray = listElements.elements;

  //Get the count of displaying products
  const productList = useSelector(
    (storeState) => storeState?.process?.enrollmentProcess[0]?.[1]?._Result
  );

  //To get the product Buids

  // let productArray = [];
  let [productArray, setProductArray] = useState([]);

  const productBuids = [];
  useEffect(() => {
    const sendRequest = async (productBuid, productBuidObj) => {
      const resp = await http
        .post(appConfig.SSP_MID_URL + '/getProductDetails', {
          additionalInformation: { productBuid },
        })
        .then((resp) => {
          setProductArray((productArray) => [...productArray, resp.data]);
          productArray = { ...productArray, data: productBuidObj };
          setShowLoader(false);
        });
      
    };

    var arr = [];
    for (let i = 0; i < productList?.length; i++) {
      const productBuidObj = productList[i];
      const productBuid = productBuidObj.bUID;
      try {
        setShowLoader(true);
        sendRequest(productBuid, productBuidObj);
        arr.push(a);
      } catch (error) {
        console.log('API error1: ', error);
      }
    }
    return arr;
  }, []);


  if (showLoader) {
    /* loader to show untill API call gets completed */
    return <Loader loading={showLoader} />;
  }

  //Outer Elements
  const getElements = () => {
    elements.forEach((element) => {
      finalElements.push(
        <div key={element[0].name} className={'form-row col-12'} hidden={element[0].hidden}>
          <Elementor
            key={element[0].name}
            element={element[0]}
            constantsList={constantsList}
            {...props}
          />
          {props.formik.errors[formName] &&
          props.formik.errors[formName][element[0].name] &&
          props.formik.touched[formName] &&
          props.formik.touched[formName][element[0].name] ? (
            <div
              className="error-message"
              style={{ color: content.layout.errorColor, fontSize: '0.75rem' }}
            >
              {props.formik.errors[formName][element[0].name]}
            </div>
          ) : null}
        </div>
      );
    });

    //list Elements
    let productLength = productList?.length;
if(listElements?.elements?.length>0){
    for (let i = 0; i < productLength; i++) {
      var elementNew = listElements?.elements[0][0];
      let coveredDependent = productArray[i]?.productSelection?.coveredDependents.includes(
        'cCoveredSpouse' || 'cCoveredChild'
      );
      let iconDescriptionUpdated = '';
      let dependentIconUpdated = '';
      if (coveredDependent) {
        iconDescriptionUpdated = 'Dependents can be enrolled';
        dependentIconUpdated = 'iconVerified.svg';
      } else {
        iconDescriptionUpdated = 'Dependents cannot be enrolled';
        dependentIconUpdated = 'icon-not-applicable.png';
      }
      let titleUpdated = productArray[i]?.productSelection?.productName;
      // let descriptionUpdated = productArray[i]?.productSelection?.productDescription;
      let productCheckboxCode = productArray[i]?.productSelection?.productBUID;
      let productCheckboxValue = true;
      // iconDescriptionUpdated =iconDescriptionUpdated
      elementNew = {
        ...elementNew,
        title: titleUpdated,
        // description: descriptionUpdated,
        iconDescription: iconDescriptionUpdated,
        imageIcon: dependentIconUpdated,
        checkboxName: productCheckboxCode,
        checkboxValue: productCheckboxValue,
      };

      finalElements.push(
        <div key={elementNew.name + i} className={'col-12'} hidden={elementNew.hidden}>
          <Elementor
       
            key={elementNew.name + i}
            element={elementNew}
            constantsList={constantsList}
            {...props}
          />
        </div>
      );

    }
  }
    
    return finalElements;
  };

  return <div>{getElements()}</div>;
  
};

ListElements.propTypes = {
  elements: PropTypes.array,
  allFormData: PropTypes.object,
  updateFormData: PropTypes.func,
  tableRowMapper: PropTypes.func,
  tableHeaders: PropTypes.arrayOf(PropTypes.string),
};
ListElements.defaultProps = {
  elements: {},
  allFormData: {},
  tableHeaders: [],
  setAllFormData: () => {},
  tableRowMapper: () => {},
};

export default ListElements;
