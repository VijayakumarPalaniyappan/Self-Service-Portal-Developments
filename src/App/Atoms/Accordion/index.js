/* Tutorial at https://youtu.be/MAD2HnUFjgg */

import React, { useState, useEffect } from 'react';
import Accordion from './Accordion';

import MultiModal from '../../Molecules/MultiModal/index';
import { Button } from '../../Atoms';
import $ from 'jquery';
import ServiceHelper from '../../../App/Utils/Helper/MappingHelper';
import './style.css';

const AccordionList = (props) => {
  const serviceHelper = new ServiceHelper();
  const { formik } = props;
  let [currentRow, setCurrentRow] = useState(0);
  let [accordinBody, setAccordionBody] = useState([]);
  let [currentRelation, setCurrentRelation] = useState('employee');
  const [headerElements, setHeaderElements] = useState([]);

  const addModelRecord = (theKey, addExistingData) => {
 /*    props.SetContentData((prevContentData) => {
      let newAddInsuredName = `AddInsured${headerElements.length}`;
      return {
        ...prevContentData,
        formsList: {
          ...prevContentData.formsList,
          [newAddInsuredName]: prevContentData.formsList.AddInsuredInformation,
        },
        stepKeys: [...prevContentData.stepKeys, newAddInsuredName],
      };
    }); */
    setCurrentRow(headerElements.length);
    !addExistingData && $('#multipleModal').modal('show');
  };
  const editModelRecord = (currentElement) => {
   // setCurrentRow(currentElement);
   //  $('#multipleModal').modal('show');
  };
  const addRecord = (index, addExistingData) => {
    !addExistingData && $('#multipleModal').modal('hide');  

    // Need to call api and pass firstname to accordion
    let currentValue = `${
      formik &&
      formik.values[`EmployeeAdd`] &&
      formik.values[`EmployeeAdd`]['PersonalInfo'] &&
      formik.values[`EmployeeAdd`]['PersonalInfo']['firstName']
    }`;
    if (addExistingData) {
      currentValue =
        (formik &&
          formik.values[`EmployeeSearch`] &&
          formik.values[`EmployeeSearch`]['SearchForAnEmployee'] &&
          formik.values[`EmployeeSearch`]['SearchForAnEmployee']['shortName'] &&
          `${formik.values[`EmployeeSearch`]['SearchForAnEmployee']['shortName']} (Employee)`) ||
        '';
    }
    let headerSkeleton = [
      {
        type: 'label',
        name: `employeeName${index}`,
        label: 'Participations',
        placement: 'mr-1 ',
        value: `${currentValue} `,
        config: {
          className: 'ml-2 mt-1',
          style: {
            fontFamily: 'Roboto',
            fontSize: '14px',
            fontWeight: '500',
            color: '#333333',
            letterSpacing: 'normal',
            fontStretch: 'normal',
            fontStyle: 'normal',
            lineHeight: 0.92,
          },
        },
        accordingDisplay: true,
      },
    ];
    let selectSpouseSkeleton = [
      {
        type: 'select',
        name: `${index}selectRelation`,
        rearSector: 'preferedLanguageCode',
        label: 'Select Relation',
        placement: 'col-md-6 col-12',
        validations: {},
        defaultValue: null,
        options: [
          { value: 'spouse', text: 'Spouse' },
          { value: 'child', text: 'Child' },
          { value: 'employee', text: 'Employee' },
        ],
        accordingDisplay: true,
      },
    ];

    let dynamicAttributeList = {
      spouse: [
        {
          className: 'aSPCB_AdditionalData_Desc_Integer',
          fieldCode: 'int',
          fieldName: 'integer',
          codeForPopulationClass: '',
          useDefaultValue: false,
          isCalculated: false,
          minInt: 0,
          maxInt: 276447231,
          defaultValue: 0,
          fieldTempName: 'Attribute 1',
        },
        {
          className: 'aSPCB_AdditionalData_Desc_Integer',
          fieldCode: 'int',
          fieldName: 'integer',
          codeForPopulationClass: '',
          useDefaultValue: false,
          isCalculated: false,
          minInt: 0,
          maxInt: 276447231,
          defaultValue: 0,
          fieldTempName: 'Attribute 2',
        },
        {
          className: 'aSPCB_AdditionalData_Desc_Integer',
          fieldCode: 'int',
          fieldName: 'integer',
          codeForPopulationClass: '',
          useDefaultValue: false,
          isCalculated: false,
          minInt: 0,
          maxInt: 276447231,
          defaultValue: 0,
          fieldTempName: 'Attribute 3',
        },
      ],
      employee: [
        {
          className: 'aSPCB_AdditionalData_Desc_Integer',
          fieldCode: 'int',
          fieldName: 'integer',
          codeForPopulationClass: '',
          useDefaultValue: false,
          isCalculated: false,
          minInt: 0,
          maxInt: 276447231,
          defaultValue: 0,
          fieldTempName: 'Attribute 1',
        },
        {
          className: 'aSPCB_AdditionalData_Desc_Integer',
          fieldCode: 'int',
          fieldName: 'integer',
          codeForPopulationClass: '',
          useDefaultValue: false,
          isCalculated: false,
          minInt: 0,
          maxInt: 276447231,
          defaultValue: 0,
          fieldTempName: 'Attribute 2',
        },
      ],
      child: [
        {
          className: 'aSPCB_AdditionalData_Desc_Integer',
          fieldCode: 'int',
          fieldName: 'integer',
          codeForPopulationClass: '',
          useDefaultValue: false,
          isCalculated: false,
          minInt: 0,
          maxInt: 276447231,
          defaultValue: 0,
          fieldTempName: 'Attribute 1',
        },
      ],
    };
    let tempDynamicAttributes =
      index == 0 ? dynamicAttributeList['employee'] : dynamicAttributeList[currentRelation];
    let tempDynamicAttributesnew = tempDynamicAttributes.map((dynamicElement) => {
      let currentDynamicAttribute = serviceHelper.dynamicAttributeMapping(dynamicElement, index);
      return currentDynamicAttribute;
    });
    let updatedTempDynamicAttributes =
      index != 0
        ? [...selectSpouseSkeleton, ...tempDynamicAttributesnew]
        : tempDynamicAttributesnew;

    let bodySkeleton = updatedTempDynamicAttributes;
    setHeaderElements([...headerElements, headerSkeleton]);
    setAccordionBody([...accordinBody, bodySkeleton]);

  };

  useEffect(() => {
    if (headerElements.length == 0) {
     // addModelRecord('', true);
      addRecord(0, true);
    }
  }, [headerElements]);

  useEffect(() => {
    if (
      formik &&
      formik.values &&
      formik.values.AddInsured0 &&
      formik.values.AddInsured0.PersonalInfo &&
      formik.values.AddInsured0.PersonalInfo &&
      formik.values.AddInsured0.PersonalInfo.firstName == ''
    ) {
      // let formikValues = props.formik.values;
      // let updatedValue = { firstName: 'selvakumar' };
      //    formikValues.AddInsured0.PersonalInfo.firstName = 'selvakumar;'
      // formik.setValues(formikValues);
    }
  }, [formik.values]);

  return (
    <div>
      <div className="row justify-content-end">
        <div className="col-auto mb-3">
          <Button onClick={() => addModelRecord()} rounded outline>
            Add New Insured
          </Button>
        </div>
      </div>
      {headerElements &&
        headerElements.length > 0 &&
        headerElements.map((headerEles, index) => {
          return (
            <Accordion
              {...props}
              headerEles={headerEles}
              headerValues
              eleIndex={index}
              bodyElements={accordinBody[index]}
              currentIndex={index}
              setHeaderElements={setHeaderElements}
              headerElements={headerElements}
              editModelRecord={editModelRecord}
            />
          );
        })}

      {
        <div>
          <MultiModal
            {...props}
            elements={[]}
            modalId={`multipleModal`}
            modalBody={`mt-4`}
            modalTitle={`Add New Insured`}
            addRecord={addRecord}
            headerElementsLength={headerElements.length}
            add={true}
            stepName={`EmployeeAdd`}
            modalName={'multipleModal'}
          >
            {' '}
          </MultiModal>
        </div>
      }
    </div>
  );
};

export default AccordionList;
