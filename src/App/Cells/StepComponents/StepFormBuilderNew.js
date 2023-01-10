import React, {useEffect ,useState} from 'react';
import Elementor from '../../Cells/Form/Elementor';
import AddMultiple from '../../Molecules/AddMultiple/';
import {  Icon } from '../../Atoms';

import { Image } from '../../Atoms';
//import { Formik, Form, Field, useFormik } from 'formik';
import * as Yup from 'yup';
export const StepFormBuilder = (props) => {
  const { formName, content, updateFormData, elements, formik, isMultiple, multiConfig, contentData , SetContentData } = props;
  const { title, titleImage } = content.forms[formName];
  const { tableRow, maxAdds, tableHeader } = multiConfig || {};
  let [displayType, setDisplayMode] = useState('');

  const handleChange = (event) => {
    updateFormData(formName, event.currentTarget.name, event.currentTarget.value);
  };

  const tableRowMapper = (data) => {

    let editedtableRow = [];
    tableRow.map((item) => {
      if (item.type === 'expression') {
        editedtableRow.push(eval(item.value))
      } else if (item.type === 'email') {
        editedtableRow.push(<a href={`mailto:${data['email']}`}>{data['email']}</a>)

      }
    })

    return editedtableRow;

  };

  useEffect(() => {
if(contentData.displayMode && contentData.displayMode[formName] )
    setDisplayMode(contentData.displayMode[formName])
  }, [contentData.displayMode]);


  const  changeView = (formName) => {
    SetContentData((prevContentData) => {
      let view = prevContentData.displayMode[formName]  === 'view' ? 'edit' : 'view';
      setDisplayMode(view);
      return {
        ...prevContentData,
        displayMode: { ...prevContentData.displayMode, [formName]: view },
      };
    });
  }
  let nameValidationPairs = {};
  let nameValuePairs = {};

  for (let elementRows in elements) {
    for (let elementCols in elements[elementRows]) {
      const element = elements[elementRows][elementCols];
      //console.log('element', elements[elementRows][elementCols]);
      const { name, value, validations } = element;
      nameValidationPairs = { ...nameValidationPairs, [name]: validations };
      nameValuePairs = { ...nameValuePairs, [name]: value ? value : undefined };
    }
  }

  let tempYup = {};
  for (let indElement in nameValidationPairs) {
    let indYupper = Yup['string']();
    for (let indValidation in nameValidationPairs[indElement]) {
      if (indValidation === 'required') {
        indYupper = indYupper[indValidation](nameValidationPairs[indElement][indValidation]);
      } else {
        indYupper = indYupper[indValidation](
          nameValidationPairs[indElement][indValidation]['limit'],
          nameValidationPairs[indElement][indValidation]['message']
        );
      }

      tempYup = {
        ...tempYup,
        [indElement]: indYupper,
      };
    }
  }

  //console.log(tempYup);
  return (
    <div className={`${formName} ${props.cardBorder || ''}`}>
      <div className="d-flex align-items-start">
        <Image filename={titleImage} />
        <h2 className="display-4 m-0 ml-2">{title}</h2>
        { !isMultiple &&  contentData.displayMode &&  contentData.displayMode[formName] && 
        <div className = 'edit-toggle'>
        <Icon
              icon={['fas', 'pen']}
              onClick={() => changeView(formName)}
              className="action mr-2"
            />
            </div>}
      </div>
      <div>
        {isMultiple && (
          <AddMultiple
            name={formName}
            updateFormData={updateFormData}
            allFormData={formik.values[formName]}
            elements={elements}
            tableRowMapper={tableRowMapper}
            maxAdds={maxAdds}
            tableHeaders={tableHeader}
            formMode={displayType}
            {...props}
          />
        )}
      </div>
      <div>
        {!isMultiple &&
          elements &&
          elements !== [] &&
          elements.map((elementRow) => {
            return (
              <div className="form-row py-3" key={elements.indexOf(elementRow)}>
                {elementRow.map((element) => {                
                  if ( contentData.displayMode &&  contentData.displayMode[formName] && displayType !== 'edit') {  element = {...element, type : "readOnly"}}
                  return (
                    <div
                      key={element.name}
                      className={element.placement ? `col-12 dsfsf ${element.placement}` : 'col-12 sdf'}
                    >
                      <Elementor
                        key={element.name}
                        element={element}
                        handleChange={handleChange}
                        {...props}
                      />
                      {props.formik.errors[formName] &&
                        props.formik.errors[formName][element.name] &&
                        props.formik.touched[formName] &&
                        props.formik.touched[formName][element.name] ? (
                          <div>{props.formik.errors[formName][element.name]}</div>
                        ) : null}
                    </div>
                  )
                })}
              </div>
            );
          })}
      </div>
    </div>
  );
};
