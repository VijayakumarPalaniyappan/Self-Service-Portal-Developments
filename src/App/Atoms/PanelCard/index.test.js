import React from 'react';
import { configure,mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import PanelCard from './index';
import { act, waitFor } from '@testing-library/react';

configure({ adapter: new Adapter() });

describe("Tests for rendering PanelCard Component", () => {
    let props ={ 
        result : [
            { element : {
              responseFrom : {element : {name :"restest"}},
              chartData:{chartType: "Doughnut",
              displayChartLegend: true,
              name: "participationChart",
              placement: "col-lg-6 col-sm-6",
              responseFrom: "ContractInformation",
              symbol: "%",
              title: "By Participation",
              type: "charter"}
            }
            }
          ],
        id : "homePage.quickLinks",
        cardMembers:[
          {
              "cardElements": [
                  {
                      "cardConfig": {
                          "showHeader": true,
                          "showFooter": true,
                          "className": "col-12 col-sm-12 col-lg-12",
                          "alignmentClass": ""
                      },
                      "panelHeader": {
                          "config": {
                              "className": "px-3 py-1"
                          },
                          "elements": [
                              {
                                  "type": "label",
                                  "name": "ProductsandCoverages",
                                  "label": "Quotes",
                                  "placement": "mr-1",
                                  "value": "Quotes",
                                  "config": {
                                      "className": "enrollment-number"
                                  }
                              }
                          ]
                      },
                      "panelBody": {
                          "config": {
                              "className": "card-scroll"
                          },
                          "elements": [
                              {
                                  "title": "Quotes",
                                  "type": "panelCard",
                                  "name": "Quotes",
                                  "cardMembers": [
                                      {
                                          "cardElements": [
                                              {
                                                  "cardConfig": {
                                                      "showHeader": true,
                                                      "showFooter": true,
                                                      "className": "col-md-12 col-lg-12 mb-3",
                                                      "isNotMultiple": true
                                                  },
                                                  "panelHeader": {
                                                      "config": {
                                                          "className": "px-3",
                                                          "style": {
                                                              "backgroundColor": "#f8f8f9"
                                                          }
                                                      },
                                                      "elements": [
                                                          {
                                                              "type": "label",
                                                              "name": "quoteNumber",
                                                              "label": "",
                                                              "placement": "",
                                                              "value": "",
                                                              "responseFrom": "Quotes",
                                                              "config": {
                                                                  "style": {
                                                                      "fontFamily": "Roboto",
                                                                      "fontSize": "18px",
                                                                      "fontWeight": "500",
                                                                      "fontStretch": "normal",
                                                                      "color": "#040404"
                                                                  }
                                                              }
                                                          },
                                                          {
                                                              "type": "tile",
                                                              "name": "quoteStatus",
                                                              "responseFrom": "Payments",
                                                              "config": {
                                                                  "displayName": "InvoiceStatusConstants",
                                                                  "style": {
                                                                      "fontSize": "14px",
                                                                      "borderRadius": "4px",
                                                                      "backgroundColor": "#ef5a88",
                                                                      "fontFamily": "Roboto",
                                                                      "fontWeight": "500",
                                                                      "fontStretch": "normal",
                                                                      "color": "#ffffff",
                                                                      "padding": "5px 19px 6px"
                                                                  }
                                                              },
                                                              "placement": "col-lg-4 col-sm-4"
                                                          }
                                                      ]
                                                  },
                                                  "panelBody": {
                                                      "config": {
                                                          "alignment": "row"
                                                      },
                                                      "elements": [
                                                          {
                                                              "name": "Quotes",
                                                              "title": "Quotes",
                                                              "type": "elementsCard",
                                                              "isNotMultiple": "true",
                                                              "cardMembers": [
                                                                  {
                                                                      "cardConfig": {
                                                                          "className": "col-md-8 col-lg-8 mb-3",
                                                                          "cardClassName": "element-card-background "
                                                                      },
                                                                      "cardElements": [
                                                                          {
                                                                              "type": "readOnly",
                                                                              "name": "submissionDate",
                                                                              "label": "Submission Date",
                                                                              "placement": " col-12 col-md-6 col-lg-6 mb-2",
                                                                              "value": "",
                                                                              "image": "number.png",
                                                                              "config": {
                                                                                  "valueType": "date",
                                                                                  "format": "MM/DD/YYYY"
                                                                              }
                                                                          },
                                                                          {
                                                                              "type": "readOnly",
                                                                              "name": "validityEndDate",
                                                                              "label": "Vality End Date",
                                                                              "placement": " col-12 col-md-6 col-lg-6 mb-2",
                                                                              "validations": {},
                                                                              "image": "calendar.png",
                                                                              "config": {
                                                                                  "valueType": "date",
                                                                                  "format": "MM/DD/YYYY"
                                                                              }
                                                                          },
                                                                          {
                                                                              "type": "tile",
                                                                              "name": "quoteRemainingDate",
                                                                              "responseFrom": "Payments",
                                                                              "config": {
                                                                                  "displayName": "InvoiceStatusConstants",
                                                                                  "style": {
                                                                                      "fontSize": "10px",
                                                                                      "borderRadius": "4px",
                                                                                      "backgroundColor": "#ef5a88",
                                                                                      "fontFamily": "Roboto",
                                                                                      "fontWeight": "500",
                                                                                      "fontStretch": "normal",
                                                                                      "color": "#ffffff",
                                                                                      "padding": "5px 19px 6px"
                                                                                  }
                                                                              },
                                                                              "placement": " col-12 mb-2"
                                                                          },
                                                                          {
                                                                              "type": "button",
                                                                              "name": "makeHomeButton",
                                                                              "conditionalRender": {
                                                                                  "valueFrom": "Quotes[].quoteStatus",
                                                                                  "hide": "cCompleted"
                                                                              },
                                                                              "callback": {
                                                                                  "valueFrom": "Quotes[].quoteId"
                                                                              },
                                                                              "label": "Accept Quote",
                                                                              "className": "makeHomeButton",
                                                                              "placement": " col-12 col-md-6 col-lg-6 mb-2",
                                                                              "config": {}
                                                                          }
                                                                      ]
                                                                  },
                                                                  {
                                                                      "cardConfig": {
                                                                          "className": "col-md-6 col-lg-3 mb-3",
                                                                          "cardClassName": "element-card-border",
                                                                          "alignment": ""
                                                                      },
                                                                      "cardElements": [
                                                                          {
                                                                              "name": "viewInvoice",
                                                                              "type": "link",
                                                                              "liClassName": "landingPageLinks col-sm-6 col-md-1 mr-2 text-center d-none d-lg-flex",
                                                                              "renderType": "landingPage",
                                                                              "className": "",
                                                                              "value": "View Quote Details",
                                                                              "placement": "col-12 p-0",
                                                                              "to": "/employer/viewQuote"
                                                                          },
                                                                          {
                                                                              "name": "viewInvoice",
                                                                              "type": "link",
                                                                              "liClassName": "landingPageLinks col-sm-6 col-md-1 mr-2 text-center d-none d-lg-flex",
                                                                              "renderType": "landingPage",
                                                                              "placement": "col-12 p-0",
                                                                              "value": "View Quote History",
                                                                              "to": "/employer/viewQuote"
                                                                          }
                                                                      ]
                                                                  }
                                                              ]
                                                          }
                                                      ]
                                                  },
                                                  "panelFooter": {
                                                    "elements": [
                                                      {
                                                          "type": "label",
                                                          "name": "quoteNumber",
                                                          "label": "",
                                                          "placement": "",
                                                          "value": "",
                                                          "responseFrom": "Quotes",
                                                          "config": {
                                                              "style": {
                                                                  "fontFamily": "Roboto",
                                                                  "fontSize": "18px",
                                                                  "fontWeight": "500",
                                                                  "fontStretch": "normal",
                                                                  "color": "#040404"
                                                              }
                                                          }
                                                      },
                                                      {
                                                          "type": "tile",
                                                          "name": "quoteStatus",
                                                          "responseFrom": "Payments",
                                                          "config": {
                                                              "displayName": "InvoiceStatusConstants",
                                                              "style": {
                                                                  "fontSize": "14px",
                                                                  "borderRadius": "4px",
                                                                  "backgroundColor": "#ef5a88",
                                                                  "fontFamily": "Roboto",
                                                                  "fontWeight": "500",
                                                                  "fontStretch": "normal",
                                                                  "color": "#ffffff",
                                                                  "padding": "5px 19px 6px"
                                                              }
                                                          },
                                                          "placement": "col-lg-4 col-sm-4"
                                                      }
                                                  ]
                                                  }
                                              }
                                          ]
                                      }
                                  ]
                              }
                          ]
                      }
                  }
              ]
          }
      ],
      element:
      {
        "title": "panelCard",
        "type": "panelCard",
        "name": "panelCard",
        "cardMembers": [
            {
                "cardElements": [
                    {
                        "cardConfig": {
                            "showHeader": true,
                            "showFooter": true,
                            "className": "col-12 col-sm-12 col-lg-12",
                            "alignmentClass": ""
                        },
                        "panelHeader": {
                            "config": {
                                "className": "px-3 py-1"
                            },
                            "elements": [
                                {
                                    "type": "label",
                                    "name": "ProductsandCoverages",
                                    "label": "Quotes",
                                    "placement": "mr-1",
                                    "value": "Quotes",
                                    "config": {
                                        "className": "enrollment-number"
                                    }
                                }
                            ]
                        },
                        "panelBody": {
                            "config": {
                                "className": "card-scroll"
                            },
                            "elements": [
                                {
                                    "title": "Quotes",
                                    "type": "panelCard",
                                    "name": "Quotes",
                                    "cardMembers": [
                                        {
                                            "cardElements": [
                                                {
                                                    "cardConfig": {
                                                        "showHeader": true,
                                                        "showFooter": true,
                                                        "className": "col-md-12 col-lg-12 mb-3",
                                                        "isNotMultiple": true
                                                    },
                                                    "panelHeader": {
                                                        "config": {
                                                            "className": "px-3",
                                                            "style": {
                                                                "backgroundColor": "#f8f8f9"
                                                            }
                                                        },
                                                        "elements": [
                                                            {
                                                                "type": "label",
                                                                "name": "quoteNumber",
                                                                "label": "",
                                                                "placement": "",
                                                                "value": "",
                                                                "responseFrom": "Quotes",
                                                                "config": {
                                                                    "style": {
                                                                        "fontFamily": "Roboto",
                                                                        "fontSize": "18px",
                                                                        "fontWeight": "500",
                                                                        "fontStretch": "normal",
                                                                        "color": "#040404"
                                                                    }
                                                                }
                                                            },
                                                            {
                                                                "type": "tile",
                                                                "name": "quoteStatus",
                                                                "responseFrom": "Payments",
                                                                "config": {
                                                                    "displayName": "InvoiceStatusConstants",
                                                                    "style": {
                                                                        "fontSize": "14px",
                                                                        "borderRadius": "4px",
                                                                        "backgroundColor": "#ef5a88",
                                                                        "fontFamily": "Roboto",
                                                                        "fontWeight": "500",
                                                                        "fontStretch": "normal",
                                                                        "color": "#ffffff",
                                                                        "padding": "5px 19px 6px"
                                                                    }
                                                                },
                                                                "placement": "col-lg-4 col-sm-4"
                                                            }
                                                        ]
                                                    },
                                                    "panelBody": {
                                                        "config": {
                                                            "alignment": "row"
                                                        },
                                                        "elements": [
                                                            {
                                                                "name": "Quotes",
                                                                "title": "Quotes",
                                                                "type": "elementsCard",
                                                                "isNotMultiple": "true",
                                                                "cardMembers": [
                                                                    {
                                                                        "cardConfig": {
                                                                            "className": "col-md-8 col-lg-8 mb-3",
                                                                            "cardClassName": "element-card-background "
                                                                        },
                                                                        "cardElements": [
                                                                            {
                                                                                "type": "readOnly",
                                                                                "name": "submissionDate",
                                                                                "label": "Submission Date",
                                                                                "placement": " col-12 col-md-6 col-lg-6 mb-2",
                                                                                "value": "",
                                                                                "image": "number.png",
                                                                                "config": {
                                                                                    "valueType": "date",
                                                                                    "format": "MM/DD/YYYY"
                                                                                }
                                                                            },
                                                                            {
                                                                                "type": "readOnly",
                                                                                "name": "validityEndDate",
                                                                                "label": "Vality End Date",
                                                                                "placement": " col-12 col-md-6 col-lg-6 mb-2",
                                                                                "validations": {},
                                                                                "image": "calendar.png",
                                                                                "config": {
                                                                                    "valueType": "date",
                                                                                    "format": "MM/DD/YYYY"
                                                                                }
                                                                            },
                                                                            {
                                                                                "type": "tile",
                                                                                "name": "quoteRemainingDate",
                                                                                "responseFrom": "Payments",
                                                                                "config": {
                                                                                    "displayName": "InvoiceStatusConstants",
                                                                                    "style": {
                                                                                        "fontSize": "10px",
                                                                                        "borderRadius": "4px",
                                                                                        "backgroundColor": "#ef5a88",
                                                                                        "fontFamily": "Roboto",
                                                                                        "fontWeight": "500",
                                                                                        "fontStretch": "normal",
                                                                                        "color": "#ffffff",
                                                                                        "padding": "5px 19px 6px"
                                                                                    }
                                                                                },
                                                                                "placement": " col-12 mb-2"
                                                                            },
                                                                            {
                                                                                "type": "button",
                                                                                "name": "makeHomeButton",
                                                                                "conditionalRender": {
                                                                                    "valueFrom": "Quotes[].quoteStatus",
                                                                                    "hide": "cCompleted"
                                                                                },
                                                                                "callback": {
                                                                                    "valueFrom": "Quotes[].quoteId"
                                                                                },
                                                                                "label": "Accept Quote",
                                                                                "className": "makeHomeButton",
                                                                                "placement": " col-12 col-md-6 col-lg-6 mb-2",
                                                                                "config": {}
                                                                            }
                                                                        ]
                                                                    },
                                                                    {
                                                                        "cardConfig": {
                                                                            "className": "col-md-6 col-lg-3 mb-3",
                                                                            "cardClassName": "element-card-border",
                                                                            "alignment": ""
                                                                        },
                                                                        "cardElements": [
                                                                            {
                                                                                "name": "viewInvoice",
                                                                                "type": "link",
                                                                                "liClassName": "landingPageLinks col-sm-6 col-md-1 mr-2 text-center d-none d-lg-flex",
                                                                                "renderType": "landingPage",
                                                                                "className": "",
                                                                                "value": "View Quote Details",
                                                                                "placement": "col-12 p-0",
                                                                                "to": "/employer/viewQuote"
                                                                            },
                                                                            {
                                                                                "name": "viewInvoice",
                                                                                "type": "link",
                                                                                "liClassName": "landingPageLinks col-sm-6 col-md-1 mr-2 text-center d-none d-lg-flex",
                                                                                "renderType": "landingPage",
                                                                                "placement": "col-12 p-0",
                                                                                "value": "View Quote History",
                                                                                "to": "/employer/viewQuote"
                                                                            }
                                                                        ]
                                                                    }
                                                                ]
                                                            }
                                                        ]
                                                    },
                                                    "panelFooter": {
                                                      "elements": [
                                                        {
                                                            "type": "label",
                                                            "name": "quoteNumber",
                                                            "label": "",
                                                            "placement": "",
                                                            "value": "",
                                                            "responseFrom": "Quotes",
                                                            "config": {
                                                                "style": {
                                                                    "fontFamily": "Roboto",
                                                                    "fontSize": "18px",
                                                                    "fontWeight": "500",
                                                                    "fontStretch": "normal",
                                                                    "color": "#040404"
                                                                }
                                                            }
                                                        },
                                                        {
                                                            "type": "tile",
                                                            "name": "quoteStatus",
                                                            "responseFrom": "Payments",
                                                            "config": {
                                                                "displayName": "InvoiceStatusConstants",
                                                                "style": {
                                                                    "fontSize": "14px",
                                                                    "borderRadius": "4px",
                                                                    "backgroundColor": "#ef5a88",
                                                                    "fontFamily": "Roboto",
                                                                    "fontWeight": "500",
                                                                    "fontStretch": "normal",
                                                                    "color": "#ffffff",
                                                                    "padding": "5px 19px 6px"
                                                                }
                                                            },
                                                            "placement": "col-lg-4 col-sm-4"
                                                        }
                                                    ]
                                                    }
                                                }
                                            ]
                                        }
                                    ]
                                }
                            ]
                        },
                        "panelFooter": {
                          "elements": [
                            {
                                "type": "label",
                                "name": "quoteNumber",
                                "label": "",
                                "placement": "",
                                "value": "",
                                "responseFrom": "Quotes",
                                "config": {
                                    "style": {
                                        "fontFamily": "Roboto",
                                        "fontSize": "18px",
                                        "fontWeight": "500",
                                        "fontStretch": "normal",
                                        "color": "#040404"
                                    }
                                }
                            },
                            {
                                "type": "tile",
                                "name": "quoteStatus",
                                "responseFrom": "Payments",
                                "config": {
                                    "displayName": "InvoiceStatusConstants",
                                    "style": {
                                        "fontSize": "14px",
                                        "borderRadius": "4px",
                                        "backgroundColor": "#ef5a88",
                                        "fontFamily": "Roboto",
                                        "fontWeight": "500",
                                        "fontStretch": "normal",
                                        "color": "#ffffff",
                                        "padding": "5px 19px 6px"
                                    }
                                },
                                "placement": "col-lg-4 col-sm-4"
                            }
                        ]
                        }
                    }
                ]
            }
        ]
    }
    };
        
    beforeAll(() => {
        const setResultMock = jest.fn();
        const useResultMock = (useState) => [useState, setResultMock];
        jest.spyOn(React, 'useState').mockImplementation(useResultMock);
        jest.spyOn(React, 'useEffect').mockImplementation((f) => useResultMock());
        jest.spyOn(React, 'useEffect').mockImplementation(setResultMock())}
    )
    beforeEach(() => {
        const setResultMock = jest.fn();
        const useResultMock = (useState) => [useState, setResultMock];
        jest.spyOn(React, 'useState').mockImplementation(useResultMock);
        jest.spyOn(React, 'useEffect').mockImplementation((f) => useResultMock());
        jest.spyOn(React, 'useEffect').mockImplementation(setResultMock())}
    )
    afterAll(() => React.useEffect.mockRestore())
   
    let wrapper;
    it('should PanelCard render without crashing', () => {
        wrapper = mount(<PanelCard  {...props}/>)
    });

    it('should PanelCard pass snapshot test', () => {
        wrapper = shallow(<PanelCard  {...props}/>)
        expect(wrapper).toMatchSnapshot();
    });

    test('call setResult inside useEffect', () => {
        let useEffect;
        const mockUseEffect = () => {
            useEffect.mockImplementationOnce(f => f());
        };
        useEffect = jest.spyOn(React, "useEffect");
        mockUseEffect(); 
        mockUseEffect(); 
        const props = {
           defaultValue : true,
           element : {"currentDate":"2022-04-19"},
            onFocus: jest.fn(() => {
            jest.fn(() => {});
          }),
        } 
        wrapper = mount(<PanelCard {...props} />);
    });
});
  

