import React, { useState,useEffect, useRef } from 'react';
import Chevron from './Chevron';
import { FormPanel, Table, Button, Icon } from '../../Atoms';
import ServiceHelper from '../../../App/Utils/Helper/MappingHelper';
import Elementor from '../../Cells/Form/Elementor';
import './style.css';

function Accordion(props) {
  const [setActive, setActiveState] = useState('');
  const [setHeight, setHeightState] = useState('0px');
  const [setRotate, setRotateState] = useState('accordion__icon');
  const [bodyElements, setbodyElements] = useState(props.bodyElements);

  
  const [currentSelectedValue, setCurrentSelectedValue] = useState('');
  const serviceHelper = new ServiceHelper();
  const content = useRef(null);
  let {currentIndex} = props;

  function toggleAccordion() {
    setActiveState(setActive === '' ? 'accordion-active' : '');
    setHeightState(setActive === 'accordion-active' ? '0px' : `${content.current.scrollHeight}px`);
    setRotateState(setActive === 'accordion-active' ? 'accordion__icon' : 'accordion__icon rotate');
  }
  function deleteAccordin() {
    let newHeaderValues = [...props.headerElements]
    newHeaderValues.splice(currentIndex, 1);
    props.setHeaderElements(newHeaderValues);
  }
  function editAccordin() {
    props.editModelRecord(currentIndex);
  }

  useEffect(() => {

    let dynamicAttributeList = {
      "spouse": [
        {
          "className": "aSPCB_AdditionalData_Desc_Integer",
          "fieldCode": "int",
          "fieldName": "integer",
          "codeForPopulationClass": "",
          "useDefaultValue": false,
          "isCalculated": false,
          "minInt": 0,
          "maxInt": 276447231,
          "defaultValue": 0,
          "fieldTempName": "Attribute 1"
        },
        {
          "className": "aSPCB_AdditionalData_Desc_Integer",
          "fieldCode": "int",
          "fieldName": "integer",
          "codeForPopulationClass": "",
          "useDefaultValue": false,
          "isCalculated": false,
          "minInt": 0,
          "maxInt": 276447231,
          "defaultValue": 0,
          "fieldTempName": "Attribute 2"
        },
        {
          "className": "aSPCB_AdditionalData_Desc_Integer",
          "fieldCode": "int",
          "fieldName": "integer",
          "codeForPopulationClass": "",
          "useDefaultValue": false,
          "isCalculated": false,
          "minInt": 0,
          "maxInt": 276447231,
          "defaultValue": 0,
          "fieldTempName": "Attribute 3"
        }
      ],
      "employee": [
        {
          "className": "aSPCB_AdditionalData_Desc_Integer",
          "fieldCode": "int",
          "fieldName": "integer",
          "codeForPopulationClass": "",
          "useDefaultValue": false,
          "isCalculated": false,
          "minInt": 0,
          "maxInt": 276447231,
          "defaultValue": 0,
          "fieldTempName": "Attribute 1"
        },
        {
          "className": "aSPCB_AdditionalData_Desc_Integer",
          "fieldCode": "int",
          "fieldName": "integer",
          "codeForPopulationClass": "",
          "useDefaultValue": false,
          "isCalculated": false,
          "minInt": 0,
          "maxInt": 276447231,
          "defaultValue": 0,
          "fieldTempName": "Attribute 2"
        }
      ],
      "child": [
        {
          "className": "aSPCB_AdditionalData_Desc_Integer",
          "fieldCode": "int",
          "fieldName": "integer",
          "codeForPopulationClass": "",
          "useDefaultValue": false,
          "isCalculated": false,
          "minInt": 0,
          "maxInt": 276447231,
          "defaultValue": 0,
          "fieldTempName": "Attribute 1"
        }
      ]
    }

    let selectSpouseSkeleton =
      [{
        "type": "select",
        "name": `${currentIndex}selectRelation`,
        "rearSector": "preferedLanguageCode",
        "label": "Select Relation",
        "placement": "col-md-6 col-12",
        "validations": {},
        "defaultValue": null,
        "options": [
          { "value": "spouse", "text": "Spouse" },
          { "value": "child", "text": "Child" },
          { "value": "employee", "text": "Employee" }
        ],
        accordingDisplay: true

      }]

    let currentRelation = props.formik.values && props.formik.values.InsuredInformation &&  props.formik.values.InsuredInformation[`${currentIndex}selectRelation`]

 if(currentRelation) {
    let tempDynamicAttributes = currentIndex == 0 ? dynamicAttributeList['employee'] : dynamicAttributeList[currentRelation];

 
    let tempDynamicAttributesnew = tempDynamicAttributes.map((dynamicElement) => {
      let currentDynamicAttribute = serviceHelper.dynamicAttributeMapping(
        dynamicElement,
        currentIndex
      );
      return currentDynamicAttribute
    })

    let updatedTempDynamicAttributes = currentIndex != 0 ? [...selectSpouseSkeleton, ...tempDynamicAttributesnew] : tempDynamicAttributesnew;
    setbodyElements([...updatedTempDynamicAttributes ]);
    props.SetContentData((prevContentData) => {
      let newInsuredInfo = prevContentData.formsList.InsuredInformation.elements[0];
      newInsuredInfo = [...newInsuredInfo, ...updatedTempDynamicAttributes];
      return {
        ...prevContentData,
        formsList: {
          ...prevContentData.formsList,
          InsuredInformation: { elements: [newInsuredInfo] }
        }
      };
    });
    let currentFormikValues = props.formik.values;
    setTimeout(() => {
      props.formik.setValues({
        ...currentFormikValues
      });
    }, 2000);

  }
  }, [props.formik.values && props.formik.values.InsuredInformation && props.formik.values.InsuredInformation[`${currentIndex}selectRelation`]]);

  return (
    <div>
      <div className="accordion__section">
        <div className={`accordion ${setActive}`}>
          <div onClick={toggleAccordion}>
            {' '}
            <Chevron className={`${setRotate}`} width={10} fill={'#777'} />
          </div>{' '}
          {props.headerEles &&
            props.headerEles.length > 0 &&
            props.headerEles.map((element) => {
              return <Elementor {...props} element={element} />;
            })}
          <span className="ml-auto">
            <Icon onClick={deleteAccordin} icon={['fas', 'trash-alt']} className="action" />{' '}
          </span>
          <span>
            {' '}
            <Icon onClick={editAccordin} icon={['fas', 'pen']} className="action ml-2" />{' '}
          </span>
        </div>
        <div ref={content} style={{ maxHeight: `${setHeight}` }} className="accordion__content">
          {bodyElements &&
           bodyElements.length > 0 &&
           bodyElements.map((bodyElement) => {
              return (
                <div
                  key={bodyElement.name}
                  className={
                    bodyElement.placement ? `col-12 mt-2 ${bodyElement.placement}` : 'col-12 mt-2'
                  }
                >
                  <Elementor {...props} element={bodyElement} />
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
}

export default Accordion;
