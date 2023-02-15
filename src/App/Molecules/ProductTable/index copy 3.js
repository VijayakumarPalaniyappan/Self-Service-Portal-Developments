import { React, useState } from 'react';
import PropTypes from 'prop-types';
// import './styles.css';
import { Styles } from './styles';
import { useDispatch, useSelector } from 'react-redux';
// import Table from '../../Atoms'
import { Table, Banner, Button, Collapse } from '../../Atoms';
import classes from './styles.module.css';
import { find } from 'lodash';
import TableWrapper from '../TableWrapper';

const ProductTable = (props) => {
  const {
    elements,
    formName,
    // content,
  } = props;

  const empColumns = ['empName', 'empAddress', 'empPhone', 'empEmail', 'empContact'];
  const empMobileColumns = ['empName', 'empAddress'];
  const empMobilePanel = ['empPhone', 'empEmail', 'empContact'];

  const dispatch = useDispatch();

  const { isReadOnly = false } = props;

  const radioSelectedValue = useSelector(
    (storeState) => storeState?.employeeProfile?.radioSelectedValue
  );

  const radioSelectedValueIDTheft = useSelector(
    (storeState) => storeState?.employeeProfile?.radioSelectedValueIDTheft
  );

  const dependentsCoverageList = useSelector(
    (storeState) => storeState?.employeeProfile?.dependentsCoverageList
  );

  let accidentCoverageValue = dependentsCoverageList[radioSelectedValue];
  let accidentCoverageOption = dependentsCoverageList[radioSelectedValue]?.coverageLevel;
  let accidentCostPerPayPeriod = dependentsCoverageList[radioSelectedValue]?.costPerPayPeriod;

  const dependentsIDTheftCoverageList = useSelector(
    (storeState) => storeState?.employeeProfile?.dependentsIDTheftCoverageList
  );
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
    console.log(totalCostMonthly);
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
            [
              {
                value: 'Spouse ($5,000.00)',
                valueType: 'expression',
                id: 'COVERAGEOPTION',
                className: 'text-wrap',
              },
              {
                value: '$12.05',
                valueType: 'expression',
                id: 'COSTPERPAYPERIOD',
                className: 'text-wrap font-weight-bold',
              },
              {
                value: '$144.60',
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

  // let employeeProfileContent = {
  //   "title": "Employee Profile",
  //   "titleImage": "img_bank_info.png",
  //   "elements": [
  //     [
  //       {
  //         "name": "closeButton",
  //         "type": "button",
  //         "placement": "col-md-1",
  //         "className": "closeButton mr-4",
  //         "label": "Close"
  //       }
  //     ]
  //   ],
  //   "tables": [
  //     {
  //       "tableId": "EmployeeTable",
  //       "isMultiple": true,
  //       "hasWaiveCoverage": true,
  //       "hasActions": false,
  //       "dataKey": "EmployeeTable",
  //       "selectionHeader": "",
  //       "hidden":false,
  //       "hasSelectOption": false,
  //       "tableData": "EmployeeTable",
  //       "mobileActionsHeader": "",
  //       "mobileColumns": ["empName", "empAddress"],
  //       "placement": "col-md-12 px-0",
  //       "className": "col-md-12 d-none d-md-block d-lg-block d-xl-block",
  //       "mobileClassName": "col-md-12 d-sm-block d-xs-block d-md-none d-lg-none d-xl-none px-0",
  //       "mobilePanel": [ "empPhone", "empEmail", "empContact"],
  //       "columns": [
  //         "empName",
  //         "empAddress",
  //         "empPhone",
  //         "empEmail",
  //         "empContact"
  //       ],
  //       "actionsStyle": {
  //         "backgroundColor": "#0065AC",
  //         "color": "#FFFFFF"
  //       },
  //       "multiConfig": {
  //         "maxAdds": 4,
  //         "tableHeaderStyle": {
  //           "backgroundColor": "#0065AC"
  //         },
  //         "tableHeader": [
  //           {
  //             "value": "NAME",
  //             "id": "empName",
  //             "config": {
  //               "className": "col-4",
  //               "style": {
  //                 "backgroundColor": "#0065AC",
  //                 "color": "#FFFFFF"
  //               }
  //             }
  //           },
  //           {
  //             "value": "NAME",
  //             "id": "empName",
  //             "config": {
  //               "className": "col-4",
  //               "style": {
  //                 "backgroundColor": "#0065AC",
  //                 "color": "#FFFFFF"
  //               }
  //             }
  //           },
  //           {
  //             "value": "ADDRESS",
  //             "id": "empAddress",
  //             "config": {
  //               "className": "col-4",
  //               "style": {
  //                 "backgroundColor": "#0065AC",
  //                 "color": "#FFFFFF"
  //               }
  //             }
  //           },
  //           {
  //             "value": "PHONE NUMBER",
  //             "id": "empPhone",
  //             "config": {
  //               "className": "text-wrap",
  //               "style": {
  //                 "backgroundColor": "#0065AC",
  //                 "color": "#FFFFFF"
  //               }
  //             }
  //           },
  //           {
  //             "value": "EMAIL",
  //             "id": "empEmail",
  //             "config": {
  //               "className": "",
  //               "style": {
  //                 "backgroundColor": "#0065AC",
  //                 "color": "#FFFFFF"
  //               }
  //             }
  //           },
  //           {
  //             "value": "PREFERRED CONTACT METHOD",
  //             "id": "empContact",
  //             "config": {
  //               "className": "text-wrap",
  //               "style": {
  //                 "backgroundColor": "#0065AC",
  //                 "color": "#FFFFFF"
  //               }
  //             }
  //           }
  //         ],
  //         "tableRow": [

  //             {
  //               "value": name,
  //               "valueType": "expression",
  //               "id": "empName",

  //             },
  //             {
  //               "value": address,
  //               "valueType": "expression",
  //               "id": "empAddress",

  //             },
  //             {
  //               "value": phoneNumber,
  //               "valueType": "expression",
  //               "id": "empPhone",

  //             },
  //             {
  //               "value": email,
  //               "valueType": "expression",
  //               "id": "empEmail",

  //             },
  //             {
  //               "value": "Email",
  //               "valueType": "expression",
  //               "id": "empContact",

  //             }

  //         ]
  //       }
  //     }
  //   ]
  // }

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
        type: 'table',
        tableId: 'EmployeeTable',
        tableData: 'EmployeeTable',
        hidden: false,
        placement: 'col-md-12 px-0',
        className: 'col-md-12 d-none d-md-block d-lg-block d-xl-block',
        mobileClassName: 'col-md-12 d-sm-block d-xs-block d-md-none d-lg-none d-xl-none px-0',
        columns: ['coverageLevel', 'planType', 'typeOfCoverage', 'costPerPayPeriod'],
        mobileColumns: ['coverageLevel', 'costPerPayPeriod'],
        mobilePanel: ['planType', 'typeOfCoverage'],
        tableDataKeys: ['coverageLevel', ''],
        isMultiple: true,
        dataKey: 'EmployeeTableInfo',
        selectionHeader: '',
        hasActions: false,
        hasRadioButton: true,

        hasSelectOption: true,
        hasWaiveCoverage: true,
        mobileActionsHeader: '',
        tableData: 'EmployeeTable',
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
              value: 'Coverage Level',
              id: 'coverageLevel',
              mobileClassName: 'col-4',
              config: {
                className: 'offset-0 col-5',
                style: {
                  backgroundColor: '#0065AC',
                  color: '#FFFFFF',
                  'text-transform': 'uppercase',
                },
              },
            },
            {
              value: 'Plan Type',
              id: 'planType',
              mobileClassName: 'col-4',
              config: {
                mobileClassName: 'col-4',
                className: 'col-2',
                style: {
                  backgroundColor: '#0065AC',
                  color: '#FFFFFF',
                  'text-transform': 'uppercase',
                },
              },
            },
            {
              value: 'Type of Coverage',
              id: 'typeOfCoverage',
              mobileClassName: 'col-5',
              config: {
                mobileClassName: 'col-5',
                className: 'col-2',
                style: {
                  backgroundColor: '#0065AC',
                  color: '#FFFFFF',
                  'text-transform': 'uppercase',
                },
              },
            },
            {
              value: 'Cost per pay period',
              id: 'costPerPayPeriod',
              mobileClassName: 'col-6',
              config: {
                className: 'col-5 text-right',
                style: {
                  backgroundColor: '#0065AC',
                  color: '#FFFFFF',
                  fontFamily: 'NotoSansSemiBold',
                  fontSize: '0.875rem',
                  'text-transform': 'uppercase',
                },
              },
            },
          ],
          tableRow: [
            {
              value: 'adsfsdf',
              type: 'expression',
              id: 'coverageLevel',
            },
            {
              value: 'dsfsdfsf`',
              type: 'expression',
              id: 'planType',
            },
            {
              value: 'dsfsdfdsf',
              type: 'expression',
              id: 'typeOfCoverage',
            },
            {
              value: 'dsfsdfsdfsdf',
              type: 'expression',
              id: 'costPerPayPeriod',
            },
          ],
        },
      },
    ],
  };

  // let dependentInfoContent = {
  //   "title": "Dependent Information",
  //   "titleImage": "img_bank_info.png",
  //   "elements": [
  //     [
  //       {
  //         "name": "closeButton",
  //         "type": "button",
  //         "placement": "col-md-1",
  //         "className": "closeButton mr-4",
  //         "label": "Close"
  //       }
  //     ]
  //   ],
  //   "tables": [
  //     {
  //       "tableId": "5",
  //       "isMultiple": true,
  //       "hasActions": true,
  //       "mobileActionsHeader": "",
  //       "tableData": "dependentsTable",
  //       "actionsStyle": {
  //         "backgroundColor": "#0065AC",
  //         "color": "#FFFFFF"
  //       },
  //       "multiConfig": {
  //         "maxAdds": 6,
  //         "tableHeaderStyle": {
  //           "backgroundColor": "#0065AC"
  //         },
  //         "tableHeader": [
  //           {
  //             "value": "NAME",
  //             "id": "dependName",
  //             "config": {
  //               "className": "col-3",
  //               "style": {
  //                 "backgroundColor": "#0065AC",
  //                 "color": "#FFFFFF"
  //               }
  //             }
  //           },
  //           {
  //             "value": "RELATIONSHIP",
  //             "id": "dependRelation",
  //             "config": {
  //               "className": "col-3 text-left",
  //               "style": {
  //                 "backgroundColor": "#0065AC",
  //                 "color": "#FFFFFF"
  //               }
  //             }
  //           },
  //           {
  //             "value": "GENDER",
  //             "id": "dependGender",
  //             "config": {
  //               "className": "col-3 text-left",
  //               "style": {
  //                 "backgroundColor": "#0065AC",
  //                 "color": "#FFFFFF"
  //               }
  //             }
  //           },
  //           {
  //             "value": "DATE OF BIRTH",
  //             "id": "dependDOB",
  //             "config": {
  //               "className": "col-3 text-left",
  //               "style": {
  //                 "backgroundColor": "#0065AC",
  //                 "color": "#FFFFFF"
  //               }
  //             }
  //           }
  //         ],
  //         "tableRow": [

  //             {
  //               "value": "John Barret",
  //               "valueType": "expression",
  //               "id": "dependName"
  //             },
  //             {
  //               "value": "Spouse",
  //               "valueType": "expression",
  //               "id": "dependRelation",
  //               "className": "text-left"
  //             },
  //             {
  //               "value": "Male",
  //               "valueType": "expression",
  //               "id": "dependGender",
  //               "className": "text-left"
  //             },
  //             {
  //               "value": "08/20/1976",
  //               "valueType": "expression",
  //               "id": "dependDOB",
  //               "className": "text-left"
  //             }

  //         ],
  //         "tableExpandedRow": [
  //           {
  //             "value": "tableExpandedRow 1",
  //             "id": "dependName"
  //           },
  //           {
  //             "value": "tableExpandedRow 2",
  //             "id": "dependRelation"
  //           },
  //           {
  //             "value": "tableExpandedRow 2",
  //             "id": "dependGender"
  //           },
  //           {
  //             "value": "tableExpandedRow 2",
  //             "id": "dependDOB"
  //           }
  //         ]
  //       }
  //     }
  //   ]
  // }

  // let beneficiaryInfoContent = {
  //   "title": "Beneficiary Information",
  //   "titleImage": "img_bank_info.png",
  //   "elements": [
  //     [
  //       {
  //         "name": "closeButton",
  //         "type": "button",
  //         "placement": "col-md-1",
  //         "className": "closeButton mr-4",
  //         "label": "Close"
  //       }
  //     ]
  //   ],
  //   "models": [
  //     {
  //       "title": "Beneficiary Information",
  //       "collapses": [
  //         {
  //           "title": "Critical Illness Insurance",
  //           "body": [
  //             {
  //               "title": "PRIMARY BENEFICIARY"
  //             }
  //           ],
  //           "tables": [
  //             {
  //               "tableId": "5",
  //               "isMultiple": true,
  //               "hasActions": true,
  //               "dataKey": "dependentsInfo",
  //               "actionsHeader": "Actions",
  //               "mobileActionsHeader": "",
  //               "editKey": "editDependentValidations",
  //               "editModal": "addDependent",
  //               "tableData": "dependentsTable",
  //               "actionsStyle": {
  //                 "backgroundColor": "#0065AC",
  //                 "color": "#FFFFFF"
  //               },
  //               "multiConfig": {
  //                 "maxAdds": 3,
  //                 "tableHeaderStyle": {
  //                   "backgroundColor": "#0065AC"
  //                 },
  //                 "tableHeader": [
  //                   {
  //                     "value": "PRIMARY BENEFICIARY",
  //                     "id": "PRIMARYBENEFICIARY",
  //                     "config": {
  //                       "className": "col-4 text-wrap",
  //                       "style": {
  //                         "backgroundColor": "#0065AC",
  //                         "color": "#FFFFFF"
  //                       }
  //                     }
  //                   },
  //                   {
  //                     "value": "PERCENTAGE OF ALLOCATION",
  //                     "id": "PERCENTAGEOFALLOCATION",
  //                     "config": {
  //                       "className": "col-4 text-right text-wrap",
  //                       "style": {
  //                         "backgroundColor": "#0065AC",
  //                         "color": "#FFFFFF"
  //                       }
  //                     }
  //                   }
  //                 ],
  //                 "tableRow": [
  //                   [
  //                     {
  //                       "value": "John Barret",
  //                       "valueType": "expression",
  //                       "id": "PRIMARYBENEFICIARY",
  //                       "className": "text-left"
  //                     },
  //                     {
  //                       "value": "50%",
  //                       "valueType": "expression",
  //                       "id": "PERCENTAGEOFALLOCATION",
  //                       "className": "text-right"
  //                     }
  //                   ],
  //                   [
  //                     {
  //                       "value": "Bruce Barret",
  //                       "valueType": "expression",
  //                       "id": "PRIMARYBENEFICIARY",
  //                       "className": "text-wrap"
  //                     },
  //                     {
  //                       "value": "75%",
  //                       "valueType": "expression",
  //                       "id": "PERCENTAGEOFALLOCATION",
  //                       "className": "text-right"
  //                     }
  //                   ]
  //                 ],
  //                 "tableExpandedRow": [
  //                   {
  //                     "value": "tableExpandedRow 1",
  //                     "id": "PRIMARYBENEFICIARY"
  //                   },
  //                   {
  //                     "value": "tableExpandedRow 2",
  //                     "id": "PERCENTAGEOFALLOCATION"
  //                   }
  //                 ]
  //               }
  //             },
  //             {
  //               "tableId": "10",
  //               "isMultiple": true,
  //               "hasActions": true,
  //               "dataKey": "dependentsInfo",
  //               "actionsHeader": "Actions",
  //               "mobileActionsHeader": "",
  //               "editKey": "editDependentValidations",
  //               "editModal": "addDependent",
  //               "tableData": "dependentsTable",
  //               "actionsStyle": {
  //                 "backgroundColor": "#0065AC",
  //                 "color": "#FFFFFF"
  //               },
  //               "multiConfig": {
  //                 "maxAdds": 3,
  //                 "tableHeaderStyle": {
  //                   "backgroundColor": "#0065AC"
  //                 },
  //                 "tableHeader": [
  //                   {
  //                     "value": "CONTINGENT BENEFICIARY",
  //                     "id": "CONTINGENTBENEFICIARY",
  //                     "config": {
  //                       "className": "col-4 text-wrap",
  //                       "style": {
  //                         "backgroundColor": "#0065AC",
  //                         "color": "#FFFFFF"
  //                       }
  //                     }
  //                   },
  //                   {
  //                     "value": "PERCENTAGE OF ALLOCATION",
  //                     "id": "PERCENTAGEOFALLOCATION",
  //                     "config": {
  //                       "className": "col-4 text-right text-wrap",
  //                       "style": {
  //                         "backgroundColor": "#0065AC",
  //                         "color": "#FFFFFF"
  //                       }
  //                     }
  //                   }
  //                 ],
  //                 "tableRow": [
  //                   [
  //                     {
  //                       "value": "John Barret",
  //                       "valueType": "expression",
  //                       "id": "PRIMARYBENEFICIARY"
  //                     },
  //                     {
  //                       "value": "50%",
  //                       "valueType": "expression",
  //                       "id": "PERCENTAGEOFALLOCATION",
  //                       "className": "text-right"
  //                     }
  //                   ],
  //                   [
  //                     {
  //                       "value": "Bruce Barret",
  //                       "valueType": "expression",
  //                       "id": "PRIMARYBENEFICIARY"
  //                     },
  //                     {
  //                       "value": "75%",
  //                       "valueType": "expression",
  //                       "id": "PERCENTAGEOFALLOCATION",
  //                       "className": "text-right"
  //                     }
  //                   ]
  //                 ],
  //                 "tableExpandedRow": [
  //                   {
  //                     "value": "tableExpandedRow 1",
  //                     "id": "PRIMARYBENEFICIARY"
  //                   },
  //                   {
  //                     "value": "tableExpandedRow 2",
  //                     "id": "PERCENTAGEOFALLOCATION"
  //                   }
  //                 ]
  //               }
  //             }
  //           ]
  //         }
  //       ]
  //     }
  //   ]
  // }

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
    console.log('TESTING', rowsData);
    rowsData &&
      rowsData.length > 0 &&
      rowsData.forEach((item) => {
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
            <div className={classes.title}>{accidentInsuranceContent.title}</div>
            {!isReadOnly && <Button className={classes.Button}>Edit</Button>}
          </div>

          <div>
            {accidentInsuranceContent.tables?.map((table, index) => {
              let tableExpandedRow = table?.multiConfig?.tableExpandedRow?.map((expandedRow) => {
                console.log("jeny",table)
                return (
                  <div key={expandedRow.id}>
                    <h6>{expandedRow.value}</h6>
                    <p>FIRST NAME: John Barret</p>
                    <p>PERCENTAGE OF ALLOCATION: 50%</p>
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
            <div className={classes.title}>{criticalIllnessContent.title}</div>
            {!isReadOnly && <Button className={classes.Button}>Edit</Button>}
          </div>
          <div>
            {criticalIllnessContent.tables?.map((table, index) => {
              let tableExpandedRow = table?.multiConfig?.tableExpandedRow?.map((expandedRow) => {
                console.log('Jeny Log ->', table.multiConfig.tableRow);
                return (
                  <div key={expandedRow.id}>
                    <h6>{expandedRow.value}</h6>
                    <p>firstName:John Barret</p>
                    <p>PERCENTAGEOFALLOCATION: 50%</p>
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
            <div className={classes.title}>{legalAndCriticalTheftContent.legalTitle}</div>
            {!isReadOnly && <Button className={classes.Button}>Edit</Button>}
          </div>
        </div>
        <div className={classes.card}>
          <div className={classes.cardHeader}>
            <div className={classes.title}>{legalAndCriticalTheftContent.identityTheftTitle}</div>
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
              console.log('Current form name values --->', props);
              console.log('Current form name values --->', employeeProfileContent);
              console.log("jeny",table)
              return (
                <TableWrapper
                  className={classes.table}
                  key={table.tableId + index}
                  headers={table.multiConfig.tableHeader}
                  body={table.multiConfig.tableRow}
                  tableRowMapper={tableRowMapper}
                  columns={empColumns}
                  mobileColumns={table.mobileColumns}
                  hideElement={false}
                  mobileClassName={table.mobileClassName}
                  mobilePanel={table.mobilePanel}
                  multiConfig={table.multiConfig}
                  tableData={'EmployeeTable'}
                  layoutData={layoutData}
                  hasActions={false}
                  content={employeeProfileContent}
                />
              );
            })}
          </div>
        </div>
      </Banner>
      <br />
      {/* <Banner>
        <div className={classes.card}>
          <div className={classes.cardHeader}>
            <div className={classes.title}>{dependentInfoContent.title}</div>
            {!isReadOnly && <Button className={classes.Button}>Edit</Button>}
          </div>
          <div>
            {dependentInfoContent.tables?.map((table, index) => {

              return (
                <Table
                  className={classes.table}
                  key={table.tableId + index}
                  headers={table.multiConfig.tableHeader}
                  body={table.multiConfig.tableRow}
                />
              );
            })}
          </div>
        </div>
      </Banner> */}
      <br />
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
  setAllFormData: () => {},
  tableRowMapper: () => {},
};

export default ProductTable;
