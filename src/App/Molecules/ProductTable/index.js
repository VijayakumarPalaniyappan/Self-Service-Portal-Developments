import { React, useState } from 'react';
import PropTypes from 'prop-types';
// import './styles.css';
import { Styles } from './styles';
import { useDispatch, useSelector } from 'react-redux';
// import Table from '../../Atoms'
import { Table, Banner, Button, Collapse, Tile, PanelSideHeader } from '../../Atoms';
import classes from './styles.module.css';
import { find } from 'lodash';
import TableWrapper from '../TableWrapper';

const ProductTable = (props) => {
  const {
    elements,
    formName,
    // tableRowMapper,
    // content,
  } = props;

  const empColumns = ['empName', 'empAddress', 'empPhone', 'empEmail', 'empContact'];
  const empMobileColumns = ['empName', 'empAddress'];
  const empMobilePanel = ['empPhone', 'empEmail', 'empContact'];

  const dispatch = useDispatch();

  const { isReadOnly = false } = props;
  const stepKeys = useSelector((storeState) => storeState?.stepForm?.stepKeys);

  const radioSelectedValue = useSelector(
    (storeState) => storeState?.employeeProfile?.radioSelectedValue
  );

  let userSelectedOption = false;
  if (radioSelectedValue >= 0) {
    userSelectedOption = true;
  }

  const radioSelectedValueIDTheft = useSelector(
    (storeState) => storeState?.employeeProfile?.radioSelectedValueIDTheft
  );

  const { dependentsCoverageList, dependentsIDTheftCoverageList } = useSelector(
    (storeState) => storeState?.employeeProfile
  );

  let accidentCoverageValue = dependentsCoverageList[radioSelectedValue];
  let accidentCoverageOption = dependentsCoverageList[radioSelectedValue]?.coverageLevel;
  let accidentCostPerPayPeriod = dependentsCoverageList[radioSelectedValue]?.costPerPayPeriod;

  let idTheftCoverageValue = dependentsIDTheftCoverageList[radioSelectedValueIDTheft];
  let idTheftCoverageOption = dependentsIDTheftCoverageList[radioSelectedValueIDTheft]?.coverageLevel;
  let idTheftCostPerPayPeriod = dependentsIDTheftCoverageList[radioSelectedValueIDTheft]?.costPerPayPeriod;

  // const dependentsIDTheftCoverageList = useSelector(
  //   (storeState) => storeState?.employeeProfile?.dependentsIDTheftCoverageList
  // );
  const dependentsCriticalIllnessCoverageList = useSelector(
    (storeState) => storeState?.employeeProfile?.dependentsCriticalIllnessCoverageList
  );

  const personalInformation = useSelector(
    (storeState) =>
      storeState?.entities?.response?.onLoadResponseList?.PersonalInformation?.personalInformation
  );

  let name =
    personalInformation?.firstName +
    ' ' +
    personalInformation?.middleName +
    ' ' +
    personalInformation?.lastName;
  let phoneNumber = personalInformation?.personalPhone;
  let email = personalInformation?.registeredEmail;
  let address =
    personalInformation?.line1 +
    ' ' +
    personalInformation?.line2 +
    ' ' +
    personalInformation?.city +
    ' ' +
    personalInformation?.state +
    ' ' +
    personalInformation?.zipCode;

  //get dependent information from redux

  const layoutData = {
    EmployeeTable: [
      {
        empName: name,
        empAddress: address,
        empPhone: phoneNumber,
        empEmail: email,
        empContact: 'Email',
      },
    ],
  };

  const DependlayoutData = {
    DependentEmployeeTable: [
      {
        dependName: 'sadsd',
        dependRelation: 'sadsadasd',
        dependGender: '21312123123',
        dependDOB: 'aadf@yahoo.com',
      },
    ],
  };

  const finalElements = [];
  const [totalCostMonthly, setCost] = useState('$63.92');
  const [btnSelected, setSelectedBtn] = useState('day');

  let dayCostOnClick = (curDocBUID) => {
    if (curDocBUID === 'day') {
      setCost('$63.92');
      setSelectedBtn('day');
    } else {
      setCost('$767.04');
      setSelectedBtn('annual');
    }
  };

  let accidentInsuranceContent = {
    title: 'Accident Insurance',
    titleImage: 'img_bank_info.png',
    id: 'AccidentInsuranceSummary',
    name: 'AccidentInsurance',
    tables: [
      {
        tableId: 'AccidentInsurance',
        isMultiple: true,
        hasActions: true,
        mobileActionsHeader: '',
        tableData: 'dependentsTable',
        actionsStyle: {
          backgroundColor: '#0065AC',
          color: '#FFFFFF',
        },
        multiConfig: {
          maxAdds: 1,
          tableHeaderStyle: {
            backgroundColor: '#0065AC',
          },
          tableHeader: [
            {
              value: 'COVERAGE OPTION',
              id: 'COVERAGEOPTION',
              config: {
                className: 'col-6 text-wrap',
                style: {
                  backgroundColor: '#0065AC',
                  color: '#FFFFFF',
                },
              },
            },
            {
              value: 'COST PER PAY PERIOD',
              id: 'COSTPERPAYPERIOD',
              config: {
                className: 'col-4 text-left text-wrap',
                style: {
                  backgroundColor: '#0065AC',
                  color: '#FFFFFF',
                },
              },
            },
            {
              value: 'ANNUAL COST',
              id: 'ANNUALCOST',
              config: {
                className: 'col-4 text-left text-wrap',
                style: {
                  backgroundColor: '#0065AC',
                  color: '#FFFFFF',
                },
              },
            },
          ],
          tableRow: [
            [
              {
                value: accidentCoverageOption,
                valueType: 'expression',
                id: 'COVERAGEOPTION',
                className: 'text-wrap',
              },
              {
                value: accidentCostPerPayPeriod,
                valueType: 'expression',
                id: 'COSTPERPAYPERIOD',
                className: 'text-wrap font-weight-bold',
              },
              {
                value: '$122.64',
                valueType: 'expression',
                id: 'ANNUALCOST',
                className: 'text-wrap font-weight-bold',
              },
            ],
          ],
          tableExpandedRow: [
            {
              value: 'tableExpandedRow 1',
              id: 'PRIMARYBENEFICIARY',
            },
            {
              value: 'tableExpandedRow 2',
              id: 'PERCENTAGEOFALLOCATION',
            },
          ],
        },
      },
    ],
  };

  let criticalIllnessContent = {
    title: 'Critical Illness',
    legalTitle: 'Legal',
    identityTheftTitle: 'Identity-Theft',
    titleImage: 'img_bank_info.png',
    tables: [
      {
        tableId: '3',
        isMultiple: true,
        hasActions: true,
        mobileActionsHeader: '',
        tableData: 'dependentsTable',
        actionsStyle: {
          backgroundColor: '#0065AC',
          color: '#FFFFFF',
        },
        multiConfig: {
          maxAdds: 6,
          tableHeaderStyle: {
            backgroundColor: '#0065AC',
          },
          tableHeader: [
            {
              value: 'COVERAGE OPTION',
              id: 'COVERAGEOPTION',
              config: {
                className: 'col-6 text-wrap',
                style: {
                  backgroundColor: '#0065AC',
                  color: '#FFFFFF',
                },
              },
            },
            {
              value: 'COST PER PAY PERIOD',
              id: 'COSTPERPAYPERIOD',
              config: {
                className: 'col-4 text-wrap',
                style: {
                  backgroundColor: '#0065AC',
                  color: '#FFFFFF',
                },
              },
            },
            {
              value: 'ANNUAL COST',
              id: 'ANNUALCOST',
              config: {
                className: 'col-4 text-wrap',
                style: {
                  backgroundColor: '#0065AC',
                  color: '#FFFFFF',
                },
              },
            },
          ],
          tableRow: [
            [
              {
                value: 'Employee ($20,000.00)',
                valueType: 'expression',
                id: 'COVERAGEOPTION',
                className: 'text-wrap',
              },
              {
                value: '$10.22',
                valueType: 'expression',
                id: 'COSTPERPAYPERIOD',
                className: 'text-wrap font-weight-bold',
              },
              {
                value: '$122.64',
                valueType: 'expression',
                id: 'ANNUALCOST',
                className: 'text-wrap font-weight-bold',
              },
            ],
          ],
          tableExpandedRow: [
            {
              value: 'tableExpandedRow 1',
              id: 'PRIMARYBENEFICIARY',
            },
            {
              value: 'tableExpandedRow 2',
              id: 'PERCENTAGEOFALLOCATION',
            },
          ],
        },
      },
    ],
  };

  let idTheftContent = {
    title: 'ID Theft',
    titleImage: 'img_bank_info.png',
    id: 'AccidentInsuranceSummary',
    name: 'IdTheft',
    tables: [
      {
        tableId: 'IdTheft',
        isMultiple: true,
        hasActions: true,
        mobileActionsHeader: '',
        tableData: 'dependentsTable',
        actionsStyle: {
          backgroundColor: '#0065AC',
          color: '#FFFFFF',
        },
        multiConfig: {
          maxAdds: 1,
          tableHeaderStyle: {
            backgroundColor: '#0065AC',
          },
          tableHeader: [
            {
              value: 'COVERAGE OPTION',
              id: 'COVERAGEOPTION',
              config: {
                className: 'col-6 text-wrap',
                style: {
                  backgroundColor: '#0065AC',
                  color: '#FFFFFF',
                },
              },
            },
            {
              value: 'COST PER PAY PERIOD',
              id: 'COSTPERPAYPERIOD',
              config: {
                className: 'col-4 text-left text-wrap',
                style: {
                  backgroundColor: '#0065AC',
                  color: '#FFFFFF',
                },
              },
            },
            {
              value: 'ANNUAL COST',
              id: 'ANNUALCOST',
              config: {
                className: 'col-4 text-left text-wrap',
                style: {
                  backgroundColor: '#0065AC',
                  color: '#FFFFFF',
                },
              },
            },
          ],
          tableRow: [
            [
              {
                value: idTheftCoverageOption,
                valueType: 'expression',
                id: 'COVERAGEOPTION',
                className: 'text-wrap',
              },
              {
                value: idTheftCostPerPayPeriod,
                valueType: 'expression',
                id: 'COSTPERPAYPERIOD',
                className: 'text-wrap font-weight-bold',
              },
              {
                value: '$122.64',
                valueType: 'expression',
                id: 'ANNUALCOST',
                className: 'text-wrap font-weight-bold',
              },
            ],
          ],
          tableExpandedRow: [
            {
              value: 'tableExpandedRow 1',
              id: 'PRIMARYBENEFICIARY',
            },
            {
              value: 'tableExpandedRow 2',
              id: 'PERCENTAGEOFALLOCATION',
            },
          ],
        },
      },
    ],
  };

  let employeeProfileContent = {
    title: 'Employee Profile',
    titleImage: 'img_bank_info.png',
    elements: [
      [
        {
          name: 'closeButton',
          type: 'button',
          placement: 'col-md-1',
          className: 'closeButton mr-4',
          label: 'Close',
        },
      ],
    ],
    tables: [
      {
        tableId: 'EmployeeTable',
        isMultiple: true,
        hasActions: false,
        noAdditionalAction: true,
        hidden: false,
        mobileActionsHeader: '',

        tableDataKeys: ['empName', ''],
        placement: 'col-md-12 px-0',
        className: 'col-md-12 d-none d-md-block d-lg-block d-xl-block',
        mobileClassName: 'col-md-12 d-sm-block d-xs-block d-md-none d-lg-none d-xl-none px-0',
        mobileColumns: ['empName', 'empAddress'],
        mobilePanel: ['empPhone', 'empEmail', 'empContact'],
        columns: ['empName', 'empAddress', 'empPhone', 'empEmail', 'empContact'],
        actionsStyle: {
          backgroundColor: '#0065AC',
          color: '#FFFFFF',
        },
        multiConfig: {
          maxAdds: 6,
          tableHeaderStyle: {
            backgroundColor: '#0065AC',
          },
          tableHeader: [
            {
              value: 'NAME',
              id: 'empName',
              config: {
                className: 'col-3',
                style: {
                  backgroundColor: '#0065AC',
                  color: '#FFFFFF',
                },
              },
            },
            {
              value: 'ADDRESS',
              id: 'empAddress',
              config: {
                className: 'col-3',
                style: {
                  backgroundColor: '#0065AC',
                  color: '#FFFFFF',
                },
              },
            },
            {
              value: 'PHONE NUMBER',
              id: 'empPhone',
              config: {
                className: 'col-3',
                style: {
                  backgroundColor: '#0065AC',
                  color: '#FFFFFF',
                },
              },
            },
            {
              value: 'EMAIL',
              id: 'empEmail',
              config: {
                className: 'col-3',
                style: {
                  backgroundColor: '#0065AC',
                  color: '#FFFFFF',
                },
              },
            },
            {
              value: 'PREFERRED CONTACT METHOD',
              id: 'empContact',
              config: {
                className: 'col-3',
                style: {
                  backgroundColor: '#0065AC',
                  color: '#FFFFFF',
                },
              },
            },
          ],
          tableRow: [
            [
              {
                value: name,
                valueType: 'expression',
                id: 'empName',
                className: 'col-4 text-wrap',
              },
              {
                value: address,
                valueType: 'expression',
                id: 'empAddress',
                className: 'col-4 text-wrap',
              },
              {
                value: phoneNumber,
                valueType: 'expression',
                id: 'empPhone',
                className: 'text-wrap',
              },
              {
                value: email,
                valueType: 'expression',
                id: 'empEmail',
                className: 'text-wrap',
              },
              {
                value: 'Email',
                valueType: 'expression',

                id: 'empContact',
                className: 'text-wrap',
              },
            ],
          ],
        },
      },
    ],
  };

  let dependentInfoContent = {
    title: 'Dependent Information',
    titleImage: 'img_bank_info.png',
    elements: [
      [
        {
          name: 'closeButton',
          type: 'button',
          placement: 'col-md-1',
          className: 'closeButton mr-4',
          label: 'Close',
        },
      ],
    ],
    tables: [
      {
        tableId: 'DependentEmployeeTable',
        isMultiple: true,
        hasActions: false,
        noAdditionalAction: true,
        hidden: false,
        mobileActionsHeader: '',

        tableDataKeys: ['dependName', ''],
        placement: 'col-md-12 px-0',
        className: 'col-md-12 d-none d-md-block d-lg-block d-xl-block',
        mobileClassName: 'col-md-12 d-sm-block d-xs-block d-md-none d-lg-none d-xl-none px-0',
        mobileColumns: ['dependName', 'dependRelation'],
        mobilePanel: ['dependGender', 'dependDOB'],
        columns: ['dependName', 'dependRelation', 'dependGender', 'dependDOB'],
        actionsStyle: {
          backgroundColor: '#0065AC',
          color: '#FFFFFF',
        },
        multiConfig: {
          maxAdds: 6,
          tableHeaderStyle: {
            backgroundColor: '#0065AC',
          },
          tableHeader: [
            {
              value: 'NAME',
              id: 'dependName',
              config: {
                className: 'col-3',
                style: {
                  backgroundColor: '#0065AC',
                  color: '#FFFFFF',
                },
              },
            },
            {
              value: 'RELATIONSHIP',
              id: 'dependRelation',
              config: {
                className: 'col-3 text-left',
                style: {
                  backgroundColor: '#0065AC',
                  color: '#FFFFFF',
                },
              },
            },
            {
              value: 'GENDER',
              id: 'dependGender',
              config: {
                className: 'col-3 text-left',
                style: {
                  backgroundColor: '#0065AC',
                  color: '#FFFFFF',
                },
              },
            },
            {
              value: 'DATE OF BIRTH',
              id: 'dependDOB',
              config: {
                className: 'col-3 text-left',
                style: {
                  backgroundColor: '#0065AC',
                  color: '#FFFFFF',
                },
              },
            },
          ],
          tableRow: [
            [
              {
                value: 'John Barret',
                valueType: 'expression',
                id: 'dependName',
                className: 'col-4 text-wrap',
              },
              {
                value: 'Spouse',
                valueType: 'expression',
                id: 'dependRelation',
                className: 'col-4 text-wrap',
              },
              {
                value: 'Male',
                valueType: 'expression',
                id: 'dependGender',
                className: 'col-4 text-wrap',
              },
              {
                value: '08/20/1976',
                valueType: 'expression',
                id: 'dependDOB',
                className: 'col-4 text-wrap',
              },
            ],
          ],
        },
      },
    ],
  };

  let beneficiaryInfoContent = {
    title: 'Beneficiary Information',
    titleImage: 'img_bank_info.png',
    elements: [
      [
        {
          name: 'closeButton',
          type: 'button',
          placement: 'col-md-1',
          className: 'closeButton mr-4',
          label: 'Close',
        },
      ],
    ],
    models: [
      {
        title: 'Beneficiary Information',
        collapses: [
          {
            title: 'Critical Illness Insurance',
            body: [
              {
                title: 'PRIMARY BENEFICIARY',
              },
            ],
            tables: [
              {
                tableId: '5',
                isMultiple: true,
                hasActions: true,
                dataKey: 'dependentsInfo',
                actionsHeader: 'Actions',
                mobileActionsHeader: '',
                editKey: 'editDependentValidations',
                editModal: 'addDependent',
                tableData: 'dependentsTable',
                actionsStyle: {
                  backgroundColor: '#0065AC',
                  color: '#FFFFFF',
                },
                multiConfig: {
                  maxAdds: 3,
                  tableHeaderStyle: {
                    backgroundColor: '#0065AC',
                  },
                  tableHeader: [
                    {
                      value: 'PRIMARY BENEFICIARY',
                      id: 'PRIMARYBENEFICIARY',
                      config: {
                        className: 'col-4 text-wrap',
                        style: {
                          backgroundColor: '#0065AC',
                          color: '#FFFFFF',
                        },
                      },
                    },
                    {
                      value: 'PERCENTAGE OF ALLOCATION',
                      id: 'PERCENTAGEOFALLOCATION',
                      config: {
                        className: 'col-4 text-right text-wrap',
                        style: {
                          backgroundColor: '#0065AC',
                          color: '#FFFFFF',
                        },
                      },
                    },
                  ],
                  tableRow: [
                    [
                      {
                        value: 'John Barret',
                        valueType: 'expression',
                        id: 'PRIMARYBENEFICIARY1',
                        className: 'text-left',
                      },
                      {
                        value: '50%',
                        valueType: 'expression',
                        id: 'PERCENTAGEOFALLOCATION',
                        className: 'text-right',
                      },
                    ],
                    [
                      {
                        value: 'Bruce Barret',
                        valueType: 'expression',
                        id: 'PRIMARYBENEFICIARY2',
                        className: 'text-wrap',
                      },
                      {
                        value: '75%',
                        valueType: 'expression',
                        id: 'PERCENTAGEOFALLOCATION',
                        className: 'text-right',
                      },
                    ],
                  ],
                  tableExpandedRow: [
                    {
                      id: 'PRIMARYBENEFICIARY1',
                      sectionPanels: {
                        "panel": [0, 1, 3],
                        "sections": [
                          {
                            "noGroupStart": 0,
                            "noGroupEnd": 3
                          }
                        ]
                      },
                      "elements": [
                        [
                          {
                            "type": "panelSideHeader",
                            "outerDiv": false,
                            "name": "Personal Information",
                            "label": "Personal Information",
                            "placement": "col-md-6 pt-3",
                            "formSideBigHeader": "Personal Information",
                            "header": true
                          }
                        ],
                        [
                          {
                            "type": "text",
                            "disabled": true,
                            "name": "firstName",
                            "value": "John",
                            "update": {
                              "reduxPath": "employeeInformation.PersonalInformation.personalInformation.firstName",
                              "formikPath": "EmployeeProfile"
                            },
                            "rearSector": "shortName",
                            "label": "First Name",
                            "mapping": true,
                            "labelTitle": "First Name",
                            "placement": "col-md-2 col-sm-6 col-xs-6 col-6 pb-3",
                            "header": false,
                            "validations": {
                              "string": {}
                            },
                            "containerClassName": "col-12",
                            "contentClassName": "col-12",
                            "styleClass": ""
                          },
                          {
                            "type": "text",
                            "name": "middleName",
                            "label": "Middle Name",
                            "labelTitle": "Middle Name",
                            "value": "------",
                            "disabled": true,
                            "mapping": true,
                            "header": false,
                            "update": {
                              "reduxPath": "employeeInformation.PersonalInformation.personalInformation.middleName",
                              "formikPath": "EmployeeProfile"
                            },
                            "placement": "col-md-2 col-sm-6 col-xs-6 col-6 pb-3",
                            "validations": {
                              "string": {
                                "matches": {
                                  "regex": "^[a-zA-Z]+$",
                                  "message": "No special characters allowed"
                                }
                              }
                            },
                            "containerClassName": "col-12",
                            "contentClassName": "col-12",
                            "styleClass": ""
                          },
                          {
                            "type": "text",
                            "name": "lastName",
                            "rearSector": "name",
                            "label": "Last Name",
                            "value": "Barret",
                            "labelTitle": "Last Name",
                            "disabled": true,
                            "mapping": true,
                            "header": false,
                            "placement": "col-md-2 col-sm-6 col-xs-6 col-6 pb-3",
                            "update": {
                              "reduxPath": "employeeInformation.PersonalInformation.personalInformation.lastName",
                              "formikPath": "EmployeeProfile"
                            },
                            "validations": {
                              "string": {
                                "matches": {
                                  "regex": "^[a-zA-Z]+$",
                                  "message": "No special characters allowed"
                                }
                              }
                            },
                            "containerClassName": "col-12",
                            "contentClassName": "col-12",
                            "styleClass": ""
                          },
                          {
                            "type": "text",
                            "name": "ssn",
                            "rearSector": "sSN",
                            "label": "SSN",
                            "labelTitle": "SSN",
                            "value": "***-**-9021",
                            "disabled": true,
                            "mapping": true,
                            "formatType": "SSN",
                            "imageToggle": "icon-eye.png",
                            "placement": "col-md-2 col-sm-6 col-xs-6 col-6 pb-3",
                            "update": {
                              "reduxPath": "employeeInformation.PersonalInformation.personalInformation.ssn",
                              "formikPath": "EmployeeProfile"
                            },
                            "header": false,
                            "validations": {
                              "string": {
                                "min": { "limit": 9, "message": "SSN must have 9 digits" },
                                "max": { "limit": 9, "message": "SSN must have 9 digits" },
                                "matches": {
                                  "regex": "^[0-9]*$",
                                  "message": "SSN must have 9 digits"
                                }
                              }
                            },
                            "containerClassName": "col-12",
                            "contentClassName": "col-12 pr-0",
                            "styleClass": ""
                          },
                          {
                            "type": "date",
                            "name": "dateOfBirth",
                            "rearSector": "birthDate",

                            "mapping": true,
                            "label": "Date of Birth",
                            "labelTitle": "Date of Birth",
                            "value": "03/24/1976",
                            "config": {
                              "valueType": "date",
                              "format": "MM/DD/YYYY",
                              "className": "d-none d-sm-table-cell"
                            },
                            "placement": "col-md-2 col-sm-6 col-xs-6 col-6 pb-3",
                            "value": "03/24/1978",
                            "header": false,
                            "update": {
                              "reduxPath": "employeeInformation.PersonalInformation.personalInformation.dateOfBirth",
                              "formikPath": "EmployeeProfile"
                            },
                            "validations": {
                              "string": {
                                "min": { "limit": 6, "message": "Min length is 6" }
                              },
                              "date": {
                                "min": {
                                  "limit": -117,
                                  "unit": "y",
                                  "message": "Please enter a valid Birth Date"
                                },
                                "max": {
                                  "limit": 0,
                                  "unit": "y",
                                  "message": "Birth Date cannot be in the future"
                                }
                              }
                            },
                            "containerClassName": "col-12",
                            "contentClassName": "col-12",
                            "styleClass": ""
                          },
                          {
                            "type": "select",
                            "label": "Relationship",
                            "name": "dependentRelationship",
                            "rearSector": "dependentRelationship",
                            "value": "Spouse",
                            "header": true,
                            "displayConfig": {
                              "field": "addDependentValidations",

                              "valueUpdate": {
                                "addDependentValidations": false
                              },
                              "validateField": ["dependentRelationship"]
                            },

                            "update": {
                              "reduxPath": "personalInformation.personalInformation.mediaType",
                              "formikPath": "EmployeeProfile"
                            },
                            "placement": "col-md-2 col-sm-6 col-xs-6 col-6 pb-3",
                            "validations": {
                              "string": {
                                "validationRequiredOnTrue": {
                                  "value": "addDependentValidations",
                                  "message": "Please choose the option"
                                }
                              }
                            },
                            "options": [
                              { "value": "CH", "text": "Child" },
                              { "value": "SP", "text": "Spouse" }
                            ]
                          },
                          {
                            "type": "select",
                            "name": "gender",
                            "label": "Gender",
                            "labelTitle": "Gender",
                            "rearSector": "gender",
                            "disabled": true,
                            "value": "Male",
                            "mapping": true,
                            "header": true,
                            "placement": "col-md-2 col-sm-6 col-xs-6 col-6 pb-3",
                            "update": {
                              "reduxPath": "employeeInformation.PersonalInformation.personalInformation.gender",
                              "formikPath": "EmployeeProfile",
                              "pascalCaseSkip": ["gender"]
                            },

                            "config": {
                              "optionsname": "GenderConstants"
                            },
                            "validations": {
                              "string": {}
                            },
                            "options": [
                              { "value": "gMale", "text": "Male" },
                              { "value": "gFemale", "text": "Female" },
                              { "value": "gundisclosed", "text": "Undisclosed" }
                            ],
                            "containerClassName": "col-12",
                            "contentClassName": "col-12",
                            "styleClass": ""
                          },
                        ],
                        [
                          {
                            "type": "horizontalBar",
                            "name": "horizontalBar",
                            "horizontalBar": true,
                            "hidden": true,
                            "value": "",
                            "hideLabel": true,
                            "outerDiv": true,
                            "placement": "col-md-12"
                          }
                        ],
                        [
                          {
                            "type": "panelSideHeader",
                            "outerDiv": false,
                            "name": "Address",
                            "label": "Address",
                            "placement": "col-md-6 pt-3",
                            "formSideBigHeader": "Address",
                            "header": true
                          }
                        ],
                        [
                          {
                            "type": "text",
                            "name": "line1",
                            "rearSector": "line1",
                            "label": "Line 1",
                            "labelTitle": "Line 1",
                            "value": "1001 Timberlane Road",
                            "hidden": true,
                            "disabled": true,
                            "header": false,
                            "placement": "col-md-2 col-sm-6 col-xs-6 col-6 pb-3",
                            "update": {
                              "reduxPath": "employeeInformation.PersonalInformation.personalInformation.line1",
                              "formikPath": "EmployeeProfile"
                            },
                            "containerClassName": "col-12",
                            "contentClassName": "col-12"
                          },
                          {
                            "type": "text",
                            "name": "line2",
                            "rearSector": "line2",
                            "label": "Line 2",
                            "labelTitle": "Line 2",
                            "hidden": true,
                            "disabled": true,
                            "header": false,
                            "placement": "col-md-2 col-sm-6 col-xs-6 col-6 pb-3",
                            "update": {
                              "reduxPath": "employeeInformation.PersonalInformation.personalInformation.line2",
                              "formikPath": "EmployeeProfile"
                            },
                            "containerClassName": "col-12",
                            "contentClassName": "col-12"
                          },
                          {
                            "type": "text",
                            "name": "city",
                            "rearSector": "city",
                            "label": "City",
                            "labelTitle": "City",
                            "value": "Denver",
                            "hidden": true,
                            "disabled": true,
                            "header": false,
                            "placement": "col-md-2 col-sm-6 col-xs-6 col-6 pb-3",
                            "update": {
                              "reduxPath": "employeeInformation.PersonalInformation.personalInformation.city",
                              "formikPath": "EmployeeProfile"
                            },
                            "containerClassName": "col-12",
                            "contentClassName": "col-12"
                          },
                          {
                            "type": "text",
                            "name": "state",
                            "rearSector": "state",
                            "label": "State",
                            "labelTitle": "State",
                            "value": "CO",
                            "hidden": true,
                            "disabled": true,
                            "header": false,
                            "placement": "col-md-2 col-sm-6 col-xs-6 col-6 pb-3",
                            "update": {
                              "reduxPath": "employeeInformation.PersonalInformation.personalInformation.state",
                              "formikPath": "EmployeeProfile",
                              "pascalCaseSkip": ["state"]
                            },
                            "containerClassName": "col-12",
                            "contentClassName": "col-12"
                          },
                          {
                            "type": "text",
                            "name": "zipCode",
                            "rearSector": "zipCode",
                            "label": "Zip Code",
                            "labelTitle": "Zip Code",
                            "value": "80014",
                            "hidden": true,
                            "disabled": true,
                            "header": false,
                            "placement": "col-md-2 col-sm-6 col-xs-6 col-6 pb-3",
                            "update": {
                              "reduxPath": "employeeInformation.PersonalInformation.personalInformation.zipCode",
                              "formikPath": "EmployeeProfile"
                            },
                            "containerClassName": "col-12",
                            "contentClassName": "col-12"
                          },
                          {
                            "type": "text",
                            "name": "country",
                            "rearSector": "country",
                            "label": "Country",
                            "labelTitle": "Country",
                            "hidden": true,
                            "disabled": true,
                            "header": false,
                            "placement": "col-md-2 col-sm-6 col-xs-6 col-6 pb-3",
                            "update": {
                              "reduxPath": "employeeInformation.PersonalInformation.personalInformation.country",
                              "formikPath": "EmployeeProfile",
                              "pascalCaseSkip": ["country"]
                            },
                            "containerClassName": "col-12",
                            "contentClassName": "col-12"
                          }
                        ]
                      ],
                      tables: [
                        {
                          tableId: '5',
                          isMultiple: true,
                          hasActions: false,
                          mobileActionsHeader: '',
                          multiConfig: {
                            maxAdds: 3,
                            tableHeader: [
                              {
                                value: 'First Name',
                                id: 'cEmpFName',
                                config: {
                                  className: 'col-3',
                                  style: {
                                    color: '#00000',
                                  },
                                },
                              },
                              {
                                value: 'Middle Name',
                                id: 'cEmpMName',
                                config: {
                                  className: 'col-3',
                                  style: {
                                    color: '#00000',
                                  },
                                },
                              },
                              {
                                value: 'Last Name',
                                id: 'cEmpLName',
                                config: {
                                  className: 'col-3',
                                  style: {
                                    color: '#00000',
                                  },
                                },
                              },
                              {
                                value: 'SSN',
                                id: 'cEmpSSN',
                                config: {
                                  className: 'col-3',
                                  style: {
                                    color: '#00000',
                                  },
                                },
                              },
                              {
                                value: 'Date of Birth',
                                id: 'cEmpDOB',
                                config: {
                                  className: 'col-3',
                                  style: {
                                    color: '#00000',
                                  },
                                },
                              },
                              {
                                value: 'Relationship',
                                id: 'cEmpRelation',
                                config: {
                                  className: 'col-3',
                                  style: {
                                    color: '#00000',
                                  },
                                },
                              },
                              {
                                value: 'Gender',
                                id: 'cEmpGender',
                                config: {
                                  className: 'col-3',
                                  style: {
                                    color: '#00000',
                                  },
                                },
                              },
                            ],
                            tableRow: [
                              [
                                {
                                  value: 'John',
                                  valueType: 'expression',
                                  id: 'cEmpFName',
                                  className: 'col-4 text-wrap',
                                },
                                {
                                  value: '------',
                                  valueType: 'expression',
                                  id: 'cEmpMName',
                                  className: 'col-4 text-wrap',
                                },
                                {
                                  value: 'Barret',
                                  valueType: 'expression',
                                  id: 'cEmpLName',
                                  className: 'text-wrap',
                                },
                                {
                                  value: '***-**-9021',
                                  valueType: 'expression',
                                  id: 'cEmpSSN',
                                  className: 'text-wrap',
                                },
                                {
                                  value: '03/24/1976',
                                  valueType: 'expression',
                                  id: 'cEmpDOB',
                                  className: 'text-wrap',
                                },
                                {
                                  value: 'Spouse',
                                  valueType: 'expression',
                                  id: 'cEmpRelation',
                                  className: 'text-wrap',
                                },
                                {
                                  value: 'Male',
                                  valueType: 'expression',
                                  id: 'cEmpGender',
                                  className: 'text-wrap',
                                },
                              ]
                            ]
                          }
                        }
                      ]
                    },
                    {
                      id: 'PRIMARYBENEFICIARY2',
                      "elements": [
                        [
                          {
                            "type": "panelSideHeader",
                            "outerDiv": false,
                            "name": "Personal Information",
                            "label": "Personal Information",
                            "placement": "col-md-6 pt-3",
                            "formSideBigHeader": "Personal Information",
                            "header": true
                          }
                        ],
                        [
                          {
                            "type": "text",
                            "disabled": true,

                            "name": "firstName",
                            "value": "Bruce",
                            "update": {
                              "reduxPath": "employeeInformation.PersonalInformation.personalInformation.firstName",
                              "formikPath": "EmployeeProfile"
                            },
                            "rearSector": "shortName",
                            "label": "First Name",
                            "mapping": true,
                            "labelTitle": "First Name",

                            "placement": "col-md-2 col-sm-6 col-xs-6 col-6 pb-3",
                            "header": false,
                            "validations": {
                              "string": {}
                            },
                            "containerClassName": "col-12",
                            "contentClassName": "col-12",
                            "styleClass": ""
                          },
                          {
                            "type": "text",
                            "name": "middleName",
                            "label": "Middle Name",
                            "labelTitle": "Middle Name",
                            "value": "------",
                            "disabled": true,
                            "mapping": true,
                            "header": false,
                            "update": {
                              "reduxPath": "employeeInformation.PersonalInformation.personalInformation.middleName",
                              "formikPath": "EmployeeProfile"
                            },
                            "placement": "col-md-2 col-sm-6 col-xs-6 col-6 pb-3",
                            "validations": {
                              "string": {
                                "matches": {
                                  "regex": "^[a-zA-Z]+$",
                                  "message": "No special characters allowed"
                                }
                              }
                            },
                            "containerClassName": "col-12",
                            "contentClassName": "col-12",
                            "styleClass": ""
                          },
                          {
                            "type": "text",
                            "name": "lastName",
                            "rearSector": "name",
                            "label": "Last Name",
                            "value": "Barret",
                            "labelTitle": "Last Name",
                            "disabled": true,
                            "mapping": true,
                            "header": false,
                            "placement": "col-md-2 col-sm-6 col-xs-6 col-6 pb-3",
                            "update": {
                              "reduxPath": "employeeInformation.PersonalInformation.personalInformation.lastName",
                              "formikPath": "EmployeeProfile"
                            },
                            "validations": {
                              "string": {
                                "matches": {
                                  "regex": "^[a-zA-Z]+$",
                                  "message": "No special characters allowed"
                                }
                              }
                            },
                            "containerClassName": "col-12",
                            "contentClassName": "col-12",
                            "styleClass": ""
                          },
                          {
                            "type": "text",
                            "name": "ssn",
                            "rearSector": "sSN",
                            "label": "SSN",
                            "labelTitle": "SSN",
                            "value": "***-**-9021",
                            "disabled": true,
                            "mapping": true,
                            "formatType": "SSN",
                            "imageToggle": "icon-eye.png",
                            "placement": "col-md-2 col-sm-6 col-xs-6 col-6 pb-3",
                            "update": {
                              "reduxPath": "employeeInformation.PersonalInformation.personalInformation.ssn",
                              "formikPath": "EmployeeProfile"
                            },
                            "header": false,
                            "validations": {
                              "string": {
                                "min": { "limit": 9, "message": "SSN must have 9 digits" },
                                "max": { "limit": 9, "message": "SSN must have 9 digits" },
                                "matches": {
                                  "regex": "^[0-9]*$",
                                  "message": "SSN must have 9 digits"
                                }
                              }
                            },
                            "containerClassName": "col-12",
                            "contentClassName": "col-12 pr-0",
                            "styleClass": ""
                          },
                          {
                            "type": "date",
                            "name": "dateOfBirth",
                            "rearSector": "birthDate",

                            "mapping": true,
                            "label": "Date of Birth",
                            "labelTitle": "Date of Birth",
                            "value": "03/24/1976",
                            "config": {
                              "valueType": "date",
                              "format": "MM/DD/YYYY",
                              "className": "d-none d-sm-table-cell"
                            },
                            "placement": "col-md-2 col-sm-6 col-xs-6 col-6 pb-3",
                            "value": "03/24/1978",
                            "header": false,
                            "update": {
                              "reduxPath": "employeeInformation.PersonalInformation.personalInformation.dateOfBirth",
                              "formikPath": "EmployeeProfile"
                            },
                            "validations": {
                              "string": {
                                "min": { "limit": 6, "message": "Min length is 6" }
                              },
                              "date": {
                                "min": {
                                  "limit": -117,
                                  "unit": "y",
                                  "message": "Please enter a valid Birth Date"
                                },
                                "max": {
                                  "limit": 0,
                                  "unit": "y",
                                  "message": "Birth Date cannot be in the future"
                                }
                              }
                            },
                            "containerClassName": "col-12",
                            "contentClassName": "col-12",
                            "styleClass": ""
                          },
                          {
                            "type": "select",
                            "label": "Relationship",
                            "name": "dependentRelationship",
                            "rearSector": "dependentRelationship",
                            "value": "Spouse",
                            "header": true,
                            "displayConfig": {
                              "field": "addDependentValidations",

                              "valueUpdate": {
                                "addDependentValidations": false
                              },
                              "validateField": ["dependentRelationship"]
                            },

                            "update": {
                              "reduxPath": "personalInformation.personalInformation.mediaType",
                              "formikPath": "EmployeeProfile"
                            },
                            "placement": "col-md-2 col-sm-6 col-xs-6 col-6 pb-3",
                            "validations": {
                              "string": {
                                "validationRequiredOnTrue": {
                                  "value": "addDependentValidations",
                                  "message": "Please choose the option"
                                }
                              }
                            },
                            "options": [
                              { "value": "CH", "text": "Child" },
                              { "value": "SP", "text": "Spouse" }
                            ]
                          },
                          {
                            "type": "select",
                            "name": "gender",
                            "label": "Gender",
                            "labelTitle": "Gender",
                            "rearSector": "gender",
                            "disabled": true,
                            "value": "Male",
                            "mapping": true,
                            "header": true,
                            "placement": "col-md-2 col-sm-6 col-xs-6 col-6 pb-3",
                            "update": {
                              "reduxPath": "employeeInformation.PersonalInformation.personalInformation.gender",
                              "formikPath": "EmployeeProfile",
                              "pascalCaseSkip": ["gender"]
                            },

                            "config": {
                              "optionsname": "GenderConstants"
                            },
                            "validations": {
                              "string": {}
                            },
                            "options": [
                              { "value": "gMale", "text": "Male" },
                              { "value": "gFemale", "text": "Female" },
                              { "value": "gundisclosed", "text": "Undisclosed" }
                            ],
                            "containerClassName": "col-12",
                            "contentClassName": "col-12",
                            "styleClass": ""
                          },
                        ],
                        [
                          {
                            "type": "horizontalBar",
                            "name": "horizontalBar",
                            "horizontalBar": true,
                            "hidden": true,
                            "value": "",
                            "hideLabel": true,
                            "outerDiv": true,
                            "placement": "col-md-12"
                          }
                        ],
                        [
                          {
                            "type": "panelSideHeader",
                            "outerDiv": false,
                            "name": "Address",
                            "label": "Address",
                            "placement": "col-md-6 pt-3",
                            "formSideBigHeader": "Address",
                            "header": true
                          }
                        ],
                        [
                          {
                            "type": "text",
                            "name": "line1",
                            "rearSector": "line1",
                            "label": "Line 1",
                            "labelTitle": "Line 1",
                            "value": "1001 Timberlane Road",
                            "hidden": true,
                            "disabled": true,
                            "header": false,
                            "placement": "col-md-2 col-sm-6 col-xs-6 col-6 pb-3",
                            "update": {
                              "reduxPath": "employeeInformation.PersonalInformation.personalInformation.line1",
                              "formikPath": "EmployeeProfile"
                            },
                            "containerClassName": "col-12",
                            "contentClassName": "col-12"
                          },
                          {
                            "type": "text",
                            "name": "line2",
                            "rearSector": "line2",
                            "label": "Line 2",
                            "labelTitle": "Line 2",
                            "hidden": true,
                            "disabled": true,
                            "header": false,
                            "placement": "col-md-2 col-sm-6 col-xs-6 col-6 pb-3",
                            "update": {
                              "reduxPath": "employeeInformation.PersonalInformation.personalInformation.line2",
                              "formikPath": "EmployeeProfile"
                            },
                            "containerClassName": "col-12",
                            "contentClassName": "col-12"
                          },
                          {
                            "type": "text",
                            "name": "city",
                            "rearSector": "city",
                            "label": "City",
                            "labelTitle": "City",
                            "value": "Denver",
                            "hidden": true,
                            "disabled": true,
                            "header": false,
                            "placement": "col-md-2 col-sm-6 col-xs-6 col-6 pb-3",
                            "update": {
                              "reduxPath": "employeeInformation.PersonalInformation.personalInformation.city",
                              "formikPath": "EmployeeProfile"
                            },
                            "containerClassName": "col-12",
                            "contentClassName": "col-12"
                          },
                          {
                            "type": "text",
                            "name": "state",
                            "rearSector": "state",
                            "label": "State",
                            "labelTitle": "State",
                            "value": "CO",
                            "hidden": true,
                            "disabled": true,
                            "header": false,
                            "placement": "col-md-2 col-sm-6 col-xs-6 col-6 pb-3",
                            "update": {
                              "reduxPath": "employeeInformation.PersonalInformation.personalInformation.state",
                              "formikPath": "EmployeeProfile",
                              "pascalCaseSkip": ["state"]
                            },
                            "containerClassName": "col-12",
                            "contentClassName": "col-12"
                          },
                          {
                            "type": "text",
                            "name": "zipCode",
                            "rearSector": "zipCode",
                            "label": "Zip Code",
                            "labelTitle": "Zip Code",
                            "value": "80014",
                            "hidden": true,
                            "disabled": true,
                            "header": false,
                            "placement": "col-md-2 col-sm-6 col-xs-6 col-6 pb-3",
                            "update": {
                              "reduxPath": "employeeInformation.PersonalInformation.personalInformation.zipCode",
                              "formikPath": "EmployeeProfile"
                            },
                            "containerClassName": "col-12",
                            "contentClassName": "col-12"
                          },
                          {
                            "type": "text",
                            "name": "country",
                            "rearSector": "country",
                            "label": "Country",
                            "labelTitle": "Country",
                            "hidden": true,
                            "disabled": true,
                            "header": false,
                            "placement": "col-md-2 col-sm-6 col-xs-6 col-6 pb-3",
                            "update": {
                              "reduxPath": "employeeInformation.PersonalInformation.personalInformation.country",
                              "formikPath": "EmployeeProfile",
                              "pascalCaseSkip": ["country"]
                            },
                            "containerClassName": "col-12",
                            "contentClassName": "col-12"
                          }
                        ]
                      ],
                      tables: [
                        {
                          tableId: '5',
                          isMultiple: true,
                          hasActions: false,
                          mobileActionsHeader: '',
                          multiConfig: {
                            maxAdds: 3,
                            tableHeader: [
                              {
                                value: 'First Name',
                                id: 'cEmpFName',
                                config: {
                                  className: 'col-3',
                                  style: {
                                    color: '#00000',
                                  },
                                },
                              },
                              {
                                value: 'Middle Name',
                                id: 'cEmpMName',
                                config: {
                                  className: 'col-3',
                                  style: {
                                    color: '#00000',
                                  },
                                },
                              },
                              {
                                value: 'Last Name',
                                id: 'cEmpLName',
                                config: {
                                  className: 'col-3',
                                  style: {
                                    color: '#00000',
                                  },
                                },
                              },
                              {
                                value: 'SSN',
                                id: 'cEmpSSN',
                                config: {
                                  className: 'col-3',
                                  style: {
                                    color: '#00000',
                                  },
                                },
                              },
                              {
                                value: 'Date of Birth',
                                id: 'cEmpDOB',
                                config: {
                                  className: 'col-3',
                                  style: {
                                    color: '#00000',
                                  },
                                },
                              },
                              {
                                value: 'Relationship',
                                id: 'cEmpRelation',
                                config: {
                                  className: 'col-3',
                                  style: {
                                    color: '#00000',
                                  },
                                },
                              },
                              {
                                value: 'Gender',
                                id: 'cEmpGender',
                                config: {
                                  className: 'col-3',
                                  style: {
                                    color: '#00000',
                                  },
                                },
                              },
                            ],
                            tableRow: [
                              [
                                {
                                  value: 'Bruce',
                                  valueType: 'expression',
                                  id: 'cEmpFName',
                                  className: 'col-4 text-wrap',
                                },
                                {
                                  value: '------',
                                  valueType: 'expression',
                                  id: 'cEmpMName',
                                  className: 'col-4 text-wrap',
                                },
                                {
                                  value: 'Barret',
                                  valueType: 'expression',
                                  id: 'cEmpLName',
                                  className: 'text-wrap',
                                },
                                {
                                  value: '***-**-9021',
                                  valueType: 'expression',
                                  id: 'cEmpSSN',
                                  className: 'text-wrap',
                                },
                                {
                                  value: '03/24/1976',
                                  valueType: 'expression',
                                  id: 'cEmpDOB',
                                  className: 'text-wrap',
                                },
                                {
                                  value: 'Spouse',
                                  valueType: 'expression',
                                  id: 'cEmpRelation',
                                  className: 'text-wrap',
                                },
                                {
                                  value: 'Male',
                                  valueType: 'expression',
                                  id: 'cEmpGender',
                                  className: 'text-wrap',
                                },
                              ],
                            ]
                          }
                        }
                      ]
                    },
                  ],
                },
              },
              {
                tableId: '10',
                isMultiple: true,
                hasActions: true,
                dataKey: 'dependentsInfo',
                actionsHeader: 'Actions',
                mobileActionsHeader: '',
                editKey: 'editDependentValidations',
                editModal: 'addDependent',
                tableData: 'dependentsTable',
                actionsStyle: {
                  backgroundColor: '#0065AC',
                  color: '#FFFFFF',
                },
                multiConfig: {
                  maxAdds: 3,
                  tableHeaderStyle: {
                    backgroundColor: '#0065AC',
                  },
                  tableHeader: [
                    {
                      value: 'CONTINGENT BENEFICIARY',
                      id: 'CONTINGENTBENEFICIARY',
                      config: {
                        className: 'col-4 text-wrap',
                        style: {
                          backgroundColor: '#0065AC',
                          color: '#FFFFFF',
                        },
                      },
                    },
                    {
                      value: 'PERCENTAGE OF ALLOCATION',
                      id: 'PERCENTAGEOFALLOCATION',
                      config: {
                        className: 'col-4 text-right text-wrap',
                        style: {
                          backgroundColor: '#0065AC',
                          color: '#FFFFFF',
                        },
                      },
                    },
                  ],
                  tableRow: [
                    [
                      {
                        value: 'John Barret',
                        valueType: 'expression',
                        id: 'PRIMARYBENEFICIARY',
                      },
                      {
                        value: '50%',
                        valueType: 'expression',
                        id: 'PERCENTAGEOFALLOCATION',
                        className: 'text-right',
                      },
                    ],
                    [
                      {
                        value: 'Bruce Barret',
                        valueType: 'expression',
                        id: 'PRIMARYBENEFICIARY',
                      },
                      {
                        value: '75%',
                        valueType: 'expression',
                        id: 'PERCENTAGEOFALLOCATION',
                        className: 'text-right',
                      },
                    ],
                  ],
                  tableExpandedRow: [
                    {
                      value: 'tableExpandedRow 1',
                      id: 'PRIMARYBENEFICIARY',
                    },
                    {
                      value: 'tableExpandedRow 2',
                      id: 'PERCENTAGEOFALLOCATION',
                    },
                  ],
                },
              },
            ],
          },
        ],
      },
    ],
  };

  let tileStyle = {
    fontSize: '12px',
    color: '#00a190',
    borderRadius: '4px',
    border: 'solid 1px #00a190',
  };

  let legalAndCriticalTheftContent = {
    legalTitle: 'Legal',
    identityTheftTitle: 'Identity-Theft',
    totalCost: 'Total Cost: ',
    totalCostMonthly: '$63.92',
    elements: [
      [
        {
          name: 'closeButton',
          type: 'button',
          placement: 'col-md-1',
          className: 'closeButton mr-4',
          label: 'Close',
        },
      ],
    ],
  };

  const tableRowMapper = (data, rows = [], columns = []) => {

    const definedColumns = columns.length > 0 ? true : false;
    const tableRowsData = rows.length > 0 ? rows : [];
    const filteredRows = [];
    if (definedColumns) {
      tableRowsData.forEach((rowData) => {
        if (!!find(columns, { id: rowData.id })) filteredRows.push(rowData);
      });
    }
    /* function to form table using properties from form josn*/
    let editedtableRow = [];
    const rowsData = tableRowsData;
    rowsData &&
      rowsData.length > 0 &&
      rowsData[0].forEach((item) => {
        if (item.valueType === 'expression') {
          let { optionsname = '', className = '', valueType = '', format = '' } = item.config || {};
          let displayValue = item.value;
          className = item.className;
          editedtableRow.push({
            className: className,
            value: displayValue,
            valueType: valueType,
            format: format,
          });
        }
      });
    return editedtableRow;
  };

  return (
    <div>
      <Banner>
        <div className={classes.card}>
          <div className={classes.cardHeader}>
            <div className={classes.title}>
              {accidentInsuranceContent.title}
              {!userSelectedOption && (
                <button className={`ml-3 ${classes.ButtonWaived}`} disabled>
                  Waived
                </button>
              )}
            </div>

            {!isReadOnly && <Button className={classes.Button}>Edit</Button>}
          </div>

          {userSelectedOption && (
            <div>
              {accidentInsuranceContent.tables?.map((table, index) => {
                let tableExpandedRow = table?.multiConfig?.tableExpandedRow?.map((expandedRow) => {
                  return (
                    <div key={expandedRow.id}>
                      <h6>Covered Members</h6>
                      <p>Ann Barett(Employee)</p>
                      <p>John Bareet(Spouse)</p>
                    </div>
                  );
                });
                return (
                  <Table
                    className={classes.table}
                    key={table.tableId + index}
                    headers={table.multiConfig.tableHeader}
                    body={table.multiConfig.tableRow}
                    isViewRowDetails={true}
                    tableExpandedRow={tableExpandedRow}
                  />
                );
              })}
            </div>
          )}
        </div>

        <div className={classes.card}>
          <div className={classes.cardHeader}>
            <div className={classes.title}>{criticalIllnessContent.title}</div>
            {!isReadOnly && <Button className={classes.Button}>Edit</Button>}
          </div>
          <div>
            {criticalIllnessContent.tables?.map((table, index) => {
              let tableExpandedRow = table?.multiConfig?.tableExpandedRow?.map((expandedRow) => {
                return (
                  <div key={expandedRow.id}>
                    <h6>Covered Members</h6>
                    <p>Ann Barett(Employee)</p>
                    <p>John Barett(Spouse)</p>
                  </div>
                );
              });
              return (
                <Table
                  className={classes.table}
                  key={table.tableId + index}
                  headers={table.multiConfig.tableHeader}
                  body={table.multiConfig.tableRow}
                  isViewRowDetails={true}
                  tableExpandedRow={tableExpandedRow}
                />
              );
            })}
          </div>
        </div>


        <div className={classes.card}>
          <div className={classes.cardHeader}>
            <div className={classes.title}>{idTheftContent.title}</div>
            {!isReadOnly && <Button className={classes.Button}>Edit</Button>}
          </div>
          <div>
            {idTheftContent.tables?.map((table, index) => {
              let tableExpandedRow = table?.multiConfig?.tableExpandedRow?.map((expandedRow) => {
                return (
                  <div key={expandedRow.id}>
                    <h6>Covered Members</h6>
                    <p>Ann Barett(Employee)</p>
                    <p>John Barett(Spouse)</p>
                  </div>
                );
              });
              return (
                <Table
                  className={classes.table}
                  key={table.tableId + index}
                  headers={table.multiConfig.tableHeader}
                  body={table.multiConfig.tableRow}
                  isViewRowDetails={true}
                  tableExpandedRow={tableExpandedRow}
                />
              );
            })}
          </div>
        </div>

        {!userSelectedOption && (
          <div className={classes.card}>
            <div className={classes.cardHeader}>
              <div className={classes.title}>
                {legalAndCriticalTheftContent.legalTitle}
                <button className={`ml-3 ${classes.ButtonWaived}`} disabled>
                  Waived
                </button>
              </div>

              {!isReadOnly && <Button className={classes.Button}>Edit</Button>}
            </div>
          </div>
        )}
        <div className={classes.card}>
          <div className={classes.cardHeader}>
            <div className={classes.title}>
              {legalAndCriticalTheftContent.identityTheftTitle}
              <button className={`ml-3 ${classes.ButtonWaived}`} disabled>
                Waived
              </button>
            </div>

            {!isReadOnly && <Button className={classes.Button}>Edit</Button>}
          </div>
        </div>
        <div className={classes.card}>
          <div className={classes.totalCostCardHeader}>
            <div className={classes.totalCostLabel}>{legalAndCriticalTheftContent.totalCost}</div>
            <div className={classes.totalCost}>{totalCostMonthly}</div>
          </div>
          <div className={classes.totalCostBtnAlign}>
            <Button
              className={btnSelected === 'day' ? classes.ButtonSelected : classes.ButtonAnnual}
              onClick={() => dayCostOnClick('day')}
            >
              Per Pay Period
            </Button>
            <Button
              className={btnSelected === 'annual' ? classes.ButtonSelected : classes.ButtonAnnual}
              onClick={() => dayCostOnClick('annual')}
            >
              Annual
            </Button>
          </div>
        </div>
      </Banner>
      <br />
      <Banner>
        <div className={classes.card}>
          <div className={classes.cardHeader}>
            <div className={classes.title}>{employeeProfileContent.title}</div>
            {!isReadOnly && <Button className={classes.Button}>Edit</Button>}
          </div>
          <div>
            {employeeProfileContent.tables?.map((table, index) => {
              let tableProps = table;
              return (
                <TableWrapper
                  // className={classes.table}
                  key={table.tableId + index}
                  headers={table.multiConfig.tableHeader}
                  body={table.multiConfig.tableRow}
                  tableRowMapper={tableRowMapper}
                  columns={empColumns}
                  mobileColumns={table.mobileColumns}
                  hideElement={false}
                  mobileClassName={table.mobileClassName}
                  className={table.className}
                  mobilePanel={table.mobilePanel}
                  multiConfig={table.multiConfig}
                  tableData={table.tableId}
                  layoutData={layoutData}
                  hasActions={false}
                  formName={props.formName}
                  content={employeeProfileContent}
                  {...tableProps}
                />

                //   <Table
                //   className={classes.table}
                //   key={table.tableId + index}
                //   headers={table.multiConfig.tableHeader}
                //   body={table.multiConfig.tableRow}
                //   isViewRowDetails={true}
                //   tableExpandedRow={tableExpandedRow}
                // />
              );
            })}
          </div>
        </div>
      </Banner>
      <br />
      <Banner>
        <div className={classes.card}>
          <div className={classes.cardHeader}>
            <div className={classes.title}>{dependentInfoContent.title}</div>
            {!isReadOnly && <Button className={classes.Button}>Edit</Button>}
          </div>
          <div>
            {dependentInfoContent.tables?.map((table, index) => {
              let tableProps = table;
              return (
                // <Table
                //   className={classes.table}
                //   key={table.tableId + index}
                //   headers={table.multiConfig.tableHeader}
                //   body={table.multiConfig.tableRow}
                // />

                <TableWrapper
                  // className={classes.table}
                  key={table.tableId + index}
                  headers={table.multiConfig.tableHeader}
                  body={table.multiConfig.tableRow}
                  tableRowMapper={tableRowMapper}
                  columns={table.columns}
                  mobileColumns={table.mobileColumns}
                  hideElement={false}
                  mobileClassName={table.mobileClassName}
                  className={table.className}
                  mobilePanel={table.mobilePanel}
                  multiConfig={table.multiConfig}
                  tableData={table.tableId}
                  layoutData={DependlayoutData}
                  hasActions={false}
                  formName={props.formName}
                  content={dependentInfoContent}
                  {...tableProps}
                />
              );
            })}
          </div>
        </div>
      </Banner>
      <br />
      <Banner>
        <div className={classes.card}>
          {beneficiaryInfoContent.models.map((model, i) => (
            <div key={i}>
              <div className={classes.cardHeader}>
                <div className={classes.title}>{model.title}</div>
                {!isReadOnly && <Button className={classes.Button}>Edit</Button>}
              </div>
              <div>
                <div className={classes.collapses}>
                  {model.collapses.map((collapse, index) => {
                    return (
                      <Collapse
                        className={classes.collapses}
                        key={index}
                        title={collapse.title}
                        isAccordionImageLeftSide={true}
                        downArrow="arrow-down.svg"
                        upArrow="sm-arrow-up.svg"
                      >
                        {/* {content} */}
                        {collapse.tables.map((table) => {
                          let tableExpandedRow = table.multiConfig.tableExpandedRow.map(
                            (expandedRow) => {
                              console.log('explanded row ====>', expandedRow);
                              return (

                                <div key={expandedRow.id} className='background-color:#F0F0F0'>
                                  {/* <div className={classes.title}>
                                    {'Personal Information'}
                                  </div>

                                  <div>
                                    {expandedRow.tables?.map((table, index) => {

                                      return (
                                        <div key={index}>
                                          <div>
                                            <Table
                                              className={classes.table}
                                              key={table.tableId + index}
                                              headers={table.multiConfig.tableHeader}
                                              body={table.multiConfig.tableRow}
                                              isViewRowDetails={false}
                                            />
                                          </div>
                                          <div className={classes.title}>
                                            {'Address'}
                                          </div>
                                          <div className='col-4 padding-left:20px;'>
                                            {'1001 Timberlane Road Denver CO 80014'}
                                          </div>
                                        </div>
                                      );
                                    })}
                                  </div> */}

                                  <div>
                                    {
                                      expandedRow.elements?.map((elements) => {
                                        let displayElement = elements.map((element) => {
                                          switch (element.type) {
                                            case 'panelSideHeader':
                                              return (
                                                <PanelSideHeader
                                                  label={element.label}
                                                  formSideBigHeader={element.formSideBigHeader}
                                                >
                                                  {' '}
                                                </PanelSideHeader>
                                              );
                                            case 'horizontalBar':
                                              return <hr className={`col-md-12`} />;
                                            default:
                                              return (
                                                <>
                                                  {(element.name == 'line1' || element.name == 'line2'
                                                    || element.name == 'city' || element.name == 'state'
                                                    || element.name == 'zipCode' || element.name == 'country') ?
                                                    <div className="col-12 col-md-auto px-0">
                                                      <span style={{ margin: '0px 0px 0px 2px' }}>{element.value} </span>{' '}
                                                    </div> :
                                                    <div className={`floatingLabel ${element.placement}`}>
                                                      {element.label}
                                                      <div>{element.value}</div>
                                                    </div>
                                                  }
                                                </>
                                              );
                                          }
                                        })
                                        return <div className={`row col-12 px-md-4`}>
                                          {displayElement}
                                        </div>
                                      })
                                    }
                                  </div>
                                </div>
                              );
                            }
                          );
                          console.log('Table Rows, Beneficiary ==>', tableExpandedRow);
                          return (
                            <Table
                              key={table.tableId}
                              classNameWrapper={classes.table}
                              headers={table.multiConfig.tableHeader}
                              body={table.multiConfig.tableRow}
                              tableExpandedRow={tableExpandedRow}
                              isExpandedRows={true}
                            />
                          );
                        })}
                      </Collapse>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Banner>
    </div>
  );
};

ProductTable.propTypes = {
  elements: PropTypes.array,
  allFormData: PropTypes.object,
  updateFormData: PropTypes.func,
  tableRowMapper: PropTypes.func,
  tableHeaders: PropTypes.arrayOf(PropTypes.string),
};
ProductTable.defaultProps = {
  elements: {},
  allFormData: {},
  tableHeaders: [],
  setAllFormData: () => { },
  tableRowMapper: () => { },
};

export default ProductTable;
