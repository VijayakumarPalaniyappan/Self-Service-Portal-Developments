import React from 'react';
import { configure,mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import TableCard from './index';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import rootReducer from '../../../Store/Slices/reducer';
import { act } from 'react-dom/test-utils';
configure({ adapter: new Adapter() });

describe("Tests for rendering TableCard Component", () => {
    let store;
    beforeEach(() => {
      store = configureStore({
        reducer: rootReducer,
      });
    });
  let props ={
      id:"table",
      cardMembers : [
        {
            "cardConfig": {
                "tableTitle": "",
                "tableImage": "",
                "tableSegment": "claims",
                
            },
            "table": {
                "tableHeader": [
                    {
                        "value": "Reference",
                        "config": {
                            "className": ""
                        }
                    },
                    {
                        "value": "Event",
                        "config": {
                            "className": ""
                        }
                    },
                    {
                        "value": "Date Declaration",
                        "config": {
                            "className": ""
                        }
                    },
                    {
                        "value": "Status",
                        "config": {
                            "className": ""
                        }
                    }
                ],
                "tableRowData": [
                    {
                        "value": "data.name",
                        "rearSector": "name",
                        "rearDataSegmentPath": "paramEntity",
                        "type": "expression",
                        "config": {
                            "className": "",
                            "valueType": "currency",
                            "value": "data.name",
                            "optionsname" : "StatusConstants"

                        },
                        "valuetype ": "currency"
                    },
                    {
                        "value": "data.name",
                        "rearSector": "name",
                        "rearDataSegmentPath": "paramEntity",
                        "type": "expression",
                        "config": {
                            "className": "",
                            "valueType": "status",
                            "optionsname" : "StatusConstants"

                        },
                        "valueType": "status"
                    },
                    {
                        "value": "data.name",
                        "rearSector": "name",
                        "rearDataSegmentPath": "paramEntity",
                        "type": "expression",
                        "config": {
                            "className": "",
                            "valueType": "inputAction",
                            "optionsname" : "StatusConstants"

                        },
                        "valueType": "status",
                        "element": {
                            "name" : "test"
                        }
                    },
                    {
                        "value": "data.name",
                        "rearSector": "name",
                        "rearDataSegmentPath": "paramEntity",
                        "type": "expression",
                        "config": {
                            "className": "",
                            "valueType": "action",
                            "optionsname" : "StatusConstants"

                        },
                        "valueType": "action",
                        "name": "test",
                        "element": {
                            "name" : "test"
                        }
                    },
                    {
                        "value": "data.lossType",
                        "rearSector": "lossType",
                        "rearDataSegmentPath": "paramEntity",
                        "type": "expression",
                        "config": {
                            "className": ""
                        }
                    },
                    {
                        "value": "data.declarationDate",
                        "rearSector": "declarationDate",
                        "rearDataSegmentPath": "paramEntity",
                        "type": "expression",
                        "config": {
                            "valueType": "date",
                            "format": "MM/DD/YYYY"
                        }
                    },
                    {
                        "value": "data.status",
                        "type": "expression",
                        "rearSector": "status",
                        "rearDataSegmentPath": "paramEntity",
                        "config": {
                            "optionsname": "StatusConstants",
                            "valueType": "status",
                            "value": ""
                        }
                    }
                ]
            }
        }
    ],
    result:{
        "viewHeader": {
            "name": "Welcome, John Smith !"
        },
        "tablesCard": {
            "contracts": [
                {
                    "internalPolicyId": "2021/4800000583",
                    "effectiveDate": "2021-10-12",
                    "terminationDate": "",
                    "status": "cActive",
                    "buid": "318844213_601",
                    "issuingCompanyCode": "W Insurance Company"
                }
            ],
            "claims": [
                {
                    "name": "00000045",
                    "claimFullId": "318850253_1701",
                    "lossType": "Short Term Disability",
                    
                    "status": "msOpen",
                    "currency" : "usd"
                },
                {
                    "name": "00000044",
                    "claimFullId": "318850253_1601",
                    "lossType": "Short Term Disability",
                    "declarationDate": "2022-03-22",
                    "status": "msOpen",
                    "type" : "currency"
                },
                {
                    "name": "00000034",
                    "claimFullId": "318850253_1401",
                    "lossType": "Short Term Disability",
                    "declarationDate": "2021-12-27",
                    "status": "msOpen"
                },
                {
                    "name": "00000034",
                    "claimFullId": "318850253_1402",
                    "lossType": "Short Term Disability",
                    "currency": "usd"
                }
            ]
        },
        "viewContact": {
            "name": "John Smith",
            "address": "3000, FARMINGTON AVE, Bristol, 06010, USA ",
            "eMail": "Email: test@abc.com",
            "phone": "Phone: 1234567890"
        },
        "Payments": {
            "_Result": [],
            "self": {
                "className": "aSLI_Manage_Accounting"
            },
            "status": 200,
            "disbursementCard": {
                "paymentsCredits": 1
            }
        }
    },
    element: {
        "title": "tablesCard",
        "name": "tablesCard",
        "type": "tablesCard",
        "cardMembers": [
            {
                "cardConfig": {
                    "tableTitle": "",
                    "tableImage": "",
                    "tableSegment": "claims",
                    "multiLevelTable": "true"
                },
                "table": {
                    "tableHeader": [
                        {
                            "value": "Reference",
                            "config": {
                                "className": ""
                            }
                        },
                        {
                            "value": "Event",
                            "config": {
                                "className": ""
                            }
                        },
                        {
                            "value": "Date Declaration",
                            "config": {
                                "className": ""
                            }
                        },
                        {
                            "value": "Status",
                            "config": {
                                "className": ""
                            }
                        }
                    ],
                    "tableRowData": [
                        {
                            "value": "data.name",
                            "rearSector": "name",
                            "rearDataSegmentPath": "paramEntity",
                            "type": "expression",
                            "config": {
                                "className": "",
                                valueType: "currency",
                                value: "usd"
                            },
                            valuetype : "currency",
                           
                        },
                        {
                            "value": "data.lossType",
                            "rearSector": "lossType",
                            "rearDataSegmentPath": "paramEntity",
                            "type": "expression",
                            "config": {
                                "className": ""
                            }
                        },
                        {
                            "value": "data.declarationDate",
                            "rearSector": "declarationDate",
                            "rearDataSegmentPath": "paramEntity",
                            "type": "expression",
                            "config": {
                                "valueType": "date",
                                "format": "MM/DD/YYYY"
                            }
                        },
                        {
                            "value": "data.status",
                            "type": "expression",
                            "rearSector": "status",
                            "rearDataSegmentPath": "paramEntity",
                            "config": {
                                "optionsname": "StatusConstants",
                                "valueType": "status",
                                "value": ""
                            }
                        },
                        {
                            "value": "usd",
                            "type": "expression",
                            "rearSector": "status",
                            "rearDataSegmentPath": "paramEntity",
                            "config": {
                                "optionsname": "StatusConstants",
                                "valueType": "currency",
                                "value": "us"
                            },
                            "valueType": "currency",

                        }
                    ]
                }
            }
        ]
       
    }
  }
     
  let wrapper;
  it('should TableCard render without crashing', () => {
        wrapper = mount( 
          <Provider store={store}>
            <TableCard {...props}/>
          </Provider>
        );
  });

  it('should TableCard pass snapshot test', () => {
        wrapper = shallow( 
          <Provider store={store}>
            <TableCard {...props}/>
          </Provider>
        );
    expect(wrapper).toMatchSnapshot();
  });
});

describe("Tests for rendering TableCard w/o result", () => {
    let store;
    beforeEach(() => {
      store = configureStore({
        reducer: rootReducer,
      });
    });
  let props ={
      id:"table",
      cardMembers : [
        {
            "cardConfig": {
                "tableTitle": "",
                "tableImage": "",
                "tableSegment": "claims",
                
            },
            "table": {
                "tableHeader": [
                    {
                        "value": "Reference",
                        "config": {
                            "className": ""
                        }
                    },
                    {
                        "value": "Event",
                        "config": {
                            "className": ""
                        }
                    },
                    {
                        "value": "Date Declaration",
                        "config": {
                            "className": ""
                        }
                    },
                    {
                        "value": "Status",
                        "config": {
                            "className": ""
                        }
                    }
                ],
                "tableRowData": [
                    {
                        "value": "data.name",
                        "rearSector": "name",
                        "rearDataSegmentPath": "paramEntity",
                        "type": "expression",
                        "config": {
                            "className": "",
                            "valueType": "currency",
                            "optionsname" : "StatusConstants"

                        },
                        "valuetype ": "currency"
                    },
                    {
                        "value": "data.name",
                        "rearSector": "name",
                        "rearDataSegmentPath": "paramEntity",
                        "type": "expression",
                        "config": {
                            "className": "",
                            "valueType": "status",
                            "optionsname" : "StatusConstants"

                        },
                        "valueType": "status"
                    },
                    {
                        "value": "data.name",
                        "rearSector": "name",
                        "rearDataSegmentPath": "paramEntity",
                        "type": "expression",
                        "config": {
                            "className": "",
                            "valueType": "inputAction",
                            "optionsname" : "StatusConstants"

                        },
                        "valueType": "status",
                        "element": {
                            "name" : "test"
                        }
                    },
                    {
                        "value": "data.name",
                        "rearSector": "name",
                        "rearDataSegmentPath": "paramEntity",
                        "type": "expression",
                        "config": {
                            "className": "",
                            "valueType": "action",
                            "optionsname" : "StatusConstants"

                        },
                        "valueType": "action",
                        "name": "test",
                        "element": {
                            "name" : "test"
                        }
                    },
                    {
                        "value": "data.lossType",
                        "rearSector": "lossType",
                        "rearDataSegmentPath": "paramEntity",
                        "type": "expression",
                        "config": {
                            "className": ""
                        }
                    },
                    {
                        "value": "data.declarationDate",
                        "rearSector": "declarationDate",
                        "rearDataSegmentPath": "paramEntity",
                        "type": "expression",
                        "config": {
                            "valueType": "date",
                            "format": "MM/DD/YYYY"
                        }
                    },
                    {
                        "value": "data.status",
                        "type": "expression",
                        "rearSector": "status",
                        "rearDataSegmentPath": "paramEntity",
                        "config": {
                            "optionsname": "StatusConstants",
                            "valueType": "status",
                            "value": ""
                        }
                    }
                ]
            }
        }
    ],
    result:{
        
    },
    element: {
        "title": "tablesCard",
        "name": "tablesCard",
        "type": "tablesCard",
        "cardMembers": [
            {
                "cardConfig": {
                    "tableTitle": "",
                    "tableImage": "",
                    "tableSegment": "claims",
                    "multiLevelTable": "true"
                },
                "table": {
                    "tableHeader": [
                        {
                            "value": "Reference",
                            "config": {
                                "className": ""
                            }
                        },
                        {
                            "value": "Event",
                            "config": {
                                "className": ""
                            }
                        },
                        {
                            "value": "Date Declaration",
                            "config": {
                                "className": ""
                            }
                        },
                        {
                            "value": "Status",
                            "config": {
                                "className": ""
                            }
                        }
                    ],
                    "tableRowData": [
                        {
                            "value": "data.name",
                            "rearSector": "name",
                            "rearDataSegmentPath": "paramEntity",
                            "type": "expression",
                            "config": {
                                "className": ""
                            },
                            valuetype  : "currency"
                        },
                        {
                            "value": "data.lossType",
                            "rearSector": "lossType",
                            "rearDataSegmentPath": "paramEntity",
                            "type": "expression",
                            "config": {
                                "className": ""
                            }
                        },
                        {
                            "value": "data.declarationDate",
                            "rearSector": "declarationDate",
                            "rearDataSegmentPath": "paramEntity",
                            "type": "expression",
                            "config": {
                                "valueType": "date",
                                "format": "MM/DD/YYYY"
                            }
                        },
                        {
                            "value": "data.status",
                            "type": "expression",
                            "rearSector": "status",
                            "rearDataSegmentPath": "paramEntity",
                            "config": {
                                "optionsname": "StatusConstants",
                                "valueType": "status",
                                "value": ""
                            }
                        }
                    ]
                }
            }
        ]
       
    }
  }
    
  let wrapper;
  it('should TableCard render without crashing', () => {
        wrapper = mount( 
          <Provider store={store}>
            <TableCard {...props}/>
          </Provider>
        );
  });

  it('should TableCard pass snapshot test', () => {
        wrapper = shallow( 
          <Provider store={store}>
            <TableCard {...props}/>
          </Provider>
        );
    expect(wrapper).toMatchSnapshot();
  });
});

describe("Tests for rendering TableCard w/o cardMembers", () => {
    let store;
    beforeEach(() => {
      store = configureStore({
        reducer: rootReducer,
      });
    });
  let props ={
      id:"table",
      cardMembers : [],
    result:{
        "viewHeader": {
            "name": "Welcome, John Smith !"
        },
        "tablesCard": {
            "contracts": [
                {
                    "internalPolicyId": "2021/4800000583",
                    "effectiveDate": "2021-10-12",
                    "terminationDate": "",
                    "status": "cActive",
                    "buid": "318844213_601",
                    "issuingCompanyCode": "W Insurance Company"
                }
            ],
            "claims": [
                {
                    "name": "00000045",
                    "claimFullId": "318850253_1701",
                    "lossType": "Short Term Disability",
                    "declarationDate": "2022-03-22",
                    "status": "msOpen"
                },
                {
                    "name": "00000044",
                    "claimFullId": "318850253_1601",
                    "lossType": "Short Term Disability",
                    "declarationDate": "2022-03-22",
                    "status": "msOpen"
                },
                {
                    "name": "00000034",
                    "claimFullId": "318850253_1401",
                    "lossType": "Short Term Disability",
                    "declarationDate": "2021-12-27",
                    "status": "msOpen"
                }
            ]
        },
        "viewContact": {
            "name": "John Smith",
            "address": "3000, FARMINGTON AVE, Bristol, 06010, USA ",
            "eMail": "Email: test@abc.com",
            "phone": "Phone: 1234567890"
        },
        "Payments": {
            "_Result": [],
            "self": {
                "className": "aSLI_Manage_Accounting"
            },
            "status": 200,
            "disbursementCard": {
                "paymentsCredits": 1
            }
        }
    },
    element: {
        "title": "tablesCard",
        "name": "tablesCard",
        "type": "tablesCard",
        "cardMembers": [
            {
                "cardConfig": {
                    "tableTitle": "",
                    "tableImage": "",
                    "tableSegment": "claims"
                },
                "table": {
                    "tableHeader": [
                        {
                            "value": "Reference",
                            "config": {
                                "className": ""
                            }
                        },
                        {
                            "value": "Event",
                            "config": {
                                "className": ""
                            }
                        },
                        {
                            "value": "Date Declaration",
                            "config": {
                                "className": ""
                            }
                        },
                        {
                            "value": "Status",
                            "config": {
                                "className": ""
                            }
                        }
                    ],
                    "tableRowData": [
                        {
                            "value": "data.name",
                            "rearSector": "name",
                            "rearDataSegmentPath": "paramEntity",
                            "type": "expression",
                            "config": {
                                "className": ""
                            },
                            valuetype  : "currency"
                        },
                        {
                            "value": "data.lossType",
                            "rearSector": "lossType",
                            "rearDataSegmentPath": "paramEntity",
                            "type": "expression",
                            "config": {
                                "className": ""
                            }
                        },
                        {
                            "value": "data.declarationDate",
                            "rearSector": "declarationDate",
                            "rearDataSegmentPath": "paramEntity",
                            "type": "expression",
                            "config": {
                                "valueType": "date",
                                "format": "MM/DD/YYYY"
                            }
                        },
                        {
                            "value": "data.status",
                            "type": "expression",
                            "rearSector": "status",
                            "rearDataSegmentPath": "paramEntity",
                            "config": {
                                "optionsname": "StatusConstants",
                                "valueType": "status",
                                "value": ""
                            }
                        }
                    ]
                }
            }
        ]
    }
  }
    
    it('should TableCard render without crashing', () => {
        mount( 
          <Provider store={store}>
            <TableCard {...props}/>
          </Provider>
        );
    });
});

describe("Tests for rendering TableCard - cardConfig.multiLevelTable", () => {
    let store;
    beforeEach(() => {
      store = configureStore({
        reducer: rootReducer,
      });
    });
  let props ={
      id:"table",
      cardMembers : [
            {
                "cardConfig": {
                    "tableTitle": "",
                    "tableImage": "",
                    "tableSegment": "claims",
                    multiLevelTable : "true"
                },
                "table": {
                    "tableHeader": [
                        {
                            "value": "Reference",
                            "config": {
                                "className": ""
                            }
                        },
                        {
                            "value": "Event",
                            "config": {
                                "className": ""
                            }
                        },
                        {
                            "value": "Date Declaration",
                            "config": {
                                "className": ""
                            }
                        },
                        {
                            "value": "Status",
                            "config": {
                                "className": ""
                            }
                        }
                    ],
                    "tableRowData": [
                        {
                            "value": "data.name",
                            "rearSector": "name",
                            "rearDataSegmentPath": "paramEntity",
                            "type": "expression",
                            "config": {
                                "className": "",
                                "valueType": "currency",
                                "optionsname" : "StatusConstants"
    
                            },
                            "valuetype ": "currency"
                        },
                        {
                            "value": "data.name",
                            "rearSector": "name",
                            "rearDataSegmentPath": "paramEntity",
                            "type": "expression",
                            "config": {
                                "className": "",
                                "valueType": "status",
                                "optionsname" : "StatusConstants"
    
                            },
                            "valueType": "status"
                        },
                        {
                            "value": "data.name",
                            "rearSector": "name",
                            "rearDataSegmentPath": "paramEntity",
                            "type": "expression",
                            "config": {
                                "className": "",
                                "valueType": "inputAction",
                                "optionsname" : "StatusConstants"
    
                            },
                            "valueType": "status",
                            "element": {
                                "name" : "test"
                            }
                        },
                        {
                            "value": "data.name",
                            "rearSector": "name",
                            "rearDataSegmentPath": "paramEntity",
                            "type": "expression",
                            "config": {
                                "className": "",
                                "valueType": "action",
                                "optionsname" : "StatusConstants"
    
                            },
                            "valueType": "action",
                            "name": "test",
                            "element": {
                                "name" : "test"
                            }
                        },
                        {
                            "value": "data.lossType",
                            "rearSector": "lossType",
                            "rearDataSegmentPath": "paramEntity",
                            "type": "expression",
                            "config": {
                                "className": ""
                            }
                        },
                        {
                            "value": "data.declarationDate",
                            "rearSector": "declarationDate",
                            "rearDataSegmentPath": "paramEntity",
                            "type": "expression",
                            "config": {
                                "valueType": "date",
                                "format": "MM/DD/YYYY"
                            }
                        },
                        {
                            "value": "data.status",
                            "type": "expression",
                            "rearSector": "status",
                            "rearDataSegmentPath": "paramEntity",
                            "config": {
                                "optionsname": "StatusConstants",
                                "valueType": "status",
                                "value": ""
                            }
                        }
                    ]
                }
            }
        ],
    
    result:{
        "viewHeader": {
            "name": "Welcome, John Smith !"
        },
        "tablesCard": {
            "contracts": [
                {
                    "internalPolicyId": "2021/4800000583",
                    "effectiveDate": "2021-10-12",
                    "terminationDate": "",
                    "status": "cActive",
                    "buid": "318844213_601",
                    "issuingCompanyCode": "W Insurance Company"
                }
            ],
            "claims": [
                {
                    "name": "00000045",
                    "claimFullId": "318850253_1701",
                    "lossType": "Short Term Disability",
                    "declarationDate": "2022-03-22",
                    "status": "msOpen"
                },
                {
                    "name": "00000044",
                    "claimFullId": "318850253_1601",
                    "lossType": "Short Term Disability",
                    "declarationDate": "2022-03-22",
                    "status": "msOpen"
                },
                {
                    "name": "00000034",
                    "claimFullId": "318850253_1401",
                    "lossType": "Short Term Disability",
                    "declarationDate": "2021-12-27",
                    "status": "msOpen"
                }
            ]
        },
        
       
    },
    element: {
        "title": "tablesCard",
        "name": "tablesCard",
        "type": "tablesCard",
        "cardMembers": [
            {
                "cardConfig": {
                    "tableTitle": "",
                    "tableImage": "",
                    "tableSegment": "claims"
                },
                "table": {
                    "tableHeader": [
                        {
                            "value": "Reference",
                            "config": {
                                "className": ""
                            }
                        },
                        {
                            "value": "Event",
                            "config": {
                                "className": ""
                            }
                        },
                        {
                            "value": "Date Declaration",
                            "config": {
                                "className": ""
                            }
                        },
                        {
                            "value": "Status",
                            "config": {
                                "className": ""
                            }
                        }
                    ],
                    "tableRowData": [
                        {
                            "value": "data.name",
                            "rearSector": "name",
                            "rearDataSegmentPath": "paramEntity",
                            "type": "expression",
                            "config": {
                                "className": ""
                            },
                            valuetype  : "currency"

                        },
                        {
                            "value": "data.lossType",
                            "rearSector": "lossType",
                            "rearDataSegmentPath": "paramEntity",
                            "type": "expression",
                            "config": {
                                "className": ""
                            }
                        },
                        {
                            "value": "data.declarationDate",
                            "rearSector": "declarationDate",
                            "rearDataSegmentPath": "paramEntity",
                            "type": "expression",
                            "config": {
                                "valueType": "date",
                                "format": "MM/DD/YYYY"
                            }
                        },
                        {
                            "value": "data.status",
                            "type": "expression",
                            "rearSector": "status",
                            "rearDataSegmentPath": "paramEntity",
                            "config": {
                                "optionsname": "StatusConstants",
                                "valueType": "status",
                                "value": ""
                            }
                        }
                    ]
                }
            }
        ]
    }
  }
   
  it('should TableCard render without crashing', () => {
        mount( 
          <Provider store={store}>
            <TableCard {...props}/>
          </Provider>
        );
  });
});

describe("Tests for rendering TableCard with item.valuetype === 'currency", () => {
    let store;
    beforeEach(() => {
      store = configureStore({
        reducer: rootReducer,
      });
    });
  let props ={
      id:"table",
      cardMembers : [
            {
                "cardConfig": {
                    "tableTitle": "",
                    "tableImage": "",
                    "tableSegment": "claims",
                    multiLevelTable : "true"
                },
                "table": {
                    "tableHeader": [
                        {
                            "value": "Reference",
                            "config": {
                                "className": ""
                            }
                        },
                        {
                            "value": "Event",
                            "config": {
                                "className": ""
                            }
                        },
                        {
                            "value": "Date Declaration",
                            "config": {
                                "className": ""
                            }
                        },
                        {
                            "value": "Status",
                            "config": {
                                "className": ""
                            }
                        }
                    ],
                    "tableRowData": [
                        {
                            "value": "data.name",
                            "rearSector": "name",
                            "rearDataSegmentPath": "paramEntity",
                            "type": "expression",
                            "config": {
                                "className": "",
                                "valueType": "currency",
                                "optionsname": "CurrencyConstants",

                            },
                            "valuetype ": "currency",
                        }
                    ]
                }
            }
        ],
    
    result:{
        "viewHeader": {
            "name": "Welcome, John Smith !"
        },
        "tablesCard": {
            "contracts": [
                {
                    "internalPolicyId": "2021/4800000583",
                    "effectiveDate": "2021-10-12",
                    "terminationDate": "",
                    "status": "cActive",
                    "buid": "318844213_601",
                    "issuingCompanyCode": "W Insurance Company"
                }
            ],
            "claims": [
                {
                    "name": "00000045",
                    "claimFullId": "318850253_1701",
                    "lossType": "Short Term Disability",
                    "declarationDate": "2022-03-22",
                    "status": "msOpen"
                },
                {
                    "name": "00000044",
                    "claimFullId": "318850253_1601",
                    "lossType": "Short Term Disability",
                    "declarationDate": "2022-03-22",
                    "status": "msOpen"
                },
                {
                    "name": "00000034",
                    "claimFullId": "318850253_1401",
                    "lossType": "Short Term Disability",
                    "declarationDate": "2021-12-27",
                    "status": "msOpen"
                }
            ]
        },
      
      
    },
    element: {
        "title": "tablesCard",
        "name": "tablesCard",
        "type": "tablesCard",
        "cardMembers": [
            {
                "cardConfig": {
                    "tableTitle": "",
                    "tableImage": "",
                    "tableSegment": "claims"
                },
                "table": {
                    "tableHeader": [
                        {
                            "value": "Reference",
                            "config": {
                                "className": ""
                            }
                        },
                        {
                            "value": "Event",
                            "config": {
                                "className": ""
                            }
                        },
                        {
                            "value": "Date Declaration",
                            "config": {
                                "className": ""
                            }
                        },
                        {
                            "value": "Status",
                            "config": {
                                "className": ""
                            }
                        }
                    ],
                    "tableRowData": [
                        {
                            "value": "data.name",
                            "rearSector": "name",
                            "rearDataSegmentPath": "paramEntity",
                            "type": "expression",
                            "config": {
                                "className": "",
                                valueType: "currency",
                                "optionsname": "CurrencyConstants",

                            },
                            valueType: "currency"

                        },
                        {
                            "value": "data.lossType",
                            "rearSector": "lossType",
                            "rearDataSegmentPath": "paramEntity",
                            "type": "expression",
                            "config": {
                                "className": ""
                            }
                        },
                        {
                            "value": "data.declarationDate",
                            "rearSector": "declarationDate",
                            "rearDataSegmentPath": "paramEntity",
                            "type": "expression",
                            "config": {
                                "valueType": "date",
                                "format": "MM/DD/YYYY"
                            }
                        },
                        {
                            "value": "data.status",
                            "type": "expression",
                            "rearSector": "status",
                            "rearDataSegmentPath": "paramEntity",
                            "config": {
                                "optionsname": "StatusConstants",
                                "valueType": "status",
                                "value": ""
                            }
                        }
                    ]
                }
            }
        ]
    }
  }
     
  it('should TableCard render without crashing', () => {
        mount( 
          <Provider store={store}>
            <TableCard {...props}/>
          </Provider>
        );
  });
});
