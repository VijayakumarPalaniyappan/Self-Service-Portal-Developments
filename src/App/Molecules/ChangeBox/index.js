import React from 'react';
import PropTypes from 'prop-types';
// import './styles.css';
import { Styles } from './styles';
import { useSelector } from 'react-redux';
import { reduxConstants } from '../../../Common/Constants/index';
import Elementor from '../../Cells/Form/Elementor';

const ChangeBox = (props) => {
  const {
    elements,
    //allFormData,
    formik,
    formName,
    changeConfig,
    constantsList,
    content,
  } = props;

  let loggedUserEntity =
    useSelector((store) => eval(reduxConstants.GetLoggedUserLegalEntity.uiPath)) || {};

  const formLeftData = (changeType) => {
    /* To map leftcard info in changebox*/
    if (content.layout.leftCardDataPath) {
      return eval(content.layout.leftCardDataPath) || {};
    }
  };

  const formRightData = (changeType) => {
    /* To map rightcard info in changebox */
    if (content.layout.rightCardDataPath) {
      return formik.values[content.layout.rightCardDataPath] || {};
    }
  };

  const filter = (elements, leftOrRight) => {
    if (changeConfig.leftCard.mappings) {
      /* To map leftcard element in changebox*/
      let data = formLeftData(changeConfig.leftCard.changeType);
      changeConfig.leftCard.mappings.forEach((element) => {
        element.value = eval(element.expression);
        
      });
    }

    if (changeConfig.rightCard.mappings) {
      /* To map rightcard element in changebox*/
      let data = formRightData(changeConfig.rightCard.changeType);
      let rightData = formRightData(changeConfig.rightCard.changeType);
      changeConfig.rightCard.mappings.forEach((element) => {
        element.value = eval(element.expression);
      });
    }

    var finalElements = { leftCard: [], rightCard: [], generalItems: [] };

    elements.forEach((row) => {
      let mapped = row.map((element, index) => {
        let additionalClass = '';

        let mapLeftObject =
          changeConfig.leftCard.mappings &&
          changeConfig.leftCard.mappings.find(
            (elementExpression) => elementExpression.mapElement === element.name
          );

        let mapRightObject =
          changeConfig.rightCard.mappings &&
          changeConfig.rightCard.mappings.find(
            (elementExpression) => elementExpression.mapElement === element.name
          );

        if (mapLeftObject) {
          element.value = mapLeftObject.value || '';
          additionalClass = ' changebox-general-items mb-3';
        } else if (mapRightObject) {
          element.value = mapRightObject.value || '';
          additionalClass = ' changebox-general-items-right mb-3';
        }

        if (element.getValuesFrom) {
          additionalClass = 'mb-3';
          if (element.name !== 'effectiveDate') {
            additionalClass = `changebox-general-items-right ${additionalClass}`;
          }
          element.value = formik.values[element.getValuesFrom][element.name] || '';
        }

          return (
               <div
              key={element.name + index}
              className={
                element.placement
                  ? `col-12 ${element.placement} ${additionalClass}`
                  : `col-12 ${additionalClass}`
              }
            >
              <Elementor
           
                key={element.name}
                element={element}
                constantsList={constantsList}
                {...props}
              />
              {props.formik.errors[formName] &&
              props.formik.errors[formName][element.name] &&
              props.formik.touched[formName] &&
              props.formik.touched[formName][element.name] ? (
                <div>{props.formik.errors[formName][element.name]}</div>
              ) : null}
            </div>
          );
        // }
      });
      if (leftOrRight(row[0], changeConfig) === 'left') finalElements.leftCard.push(mapped);
      else if (leftOrRight(row[0], changeConfig) === 'right') finalElements.rightCard.push(mapped);
      else finalElements.generalItems.push(mapped);
    });

    return finalElements;
  };

  const leftOrRight = (element, changeConfig) => {
   
    if (changeConfig.leftCard.element.indexOf(element.label) > -1) {
  
      return 'left';
    } else if (changeConfig.rightCard.element.indexOf(element.label) > -1) {
     
      return 'right';
    } else if (changeConfig.leftCard.element[0].img) {
     
      return 'left';
    } else {
    
      return '';
    }
  };

  /** Function for render form using Elementor component and display error */
  const renderForm = () => {
    const rows = filter(elements, leftOrRight);
    let { leftCard, rightCard } = changeConfig || {};

    return (
      <>
        <Styles />
        <div className="left-card-style">
          {rows.generalItems &&
            rows.generalItems.length > 0 &&
            rows.generalItems.map((row, rowIndex) => {
              return (
                <div className="row py-2" key={rowIndex}>
                  {row}
                </div>
              );
            })}
        </div>
        <div className="row">
          <div className={`  ${(leftCard.element && leftCard.className) || ''}`}>
            {rows.leftCard &&
              rows.leftCard.length > 0 &&
              rows.leftCard.map((row, rowIndex) => {
                return (
                  <div className="row " key={rowIndex}>
                    {row}
                  </div>
                );
              })}
          </div>
          <div className={` ${(rightCard.element && rightCard.className) || ''}`}>
            {rows.rightCard &&
              rows.rightCard.length > 0 &&
              rows.rightCard.map((row, rowIndex) => {
                return (
                  <div className="row  " key={rowIndex}>
                    {row}
                  </div>
                );
              })}
          </div>
        </div>
      </>
    );
  };

  return <div className="addMultiple container-fluid py-5 hide-scrollbar">{renderForm()}</div>;
};
ChangeBox.propTypes = {
  elements: PropTypes.array,
  allFormData: PropTypes.object,
  updateFormData: PropTypes.func,
  tableRowMapper: PropTypes.func,
  tableHeaders: PropTypes.arrayOf(PropTypes.string),
};
ChangeBox.defaultProps = {
  elements: {},
  allFormData: {},
  tableHeaders: [],
  setAllFormData: () => {},
  tableRowMapper: () => {},
};

export default ChangeBox;
