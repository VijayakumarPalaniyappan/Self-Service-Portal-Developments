import React from 'react'

import { configure, mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import CardGenerator from './index';
import { act } from 'react-dom/test-utils';
import { Provider } from 'react-redux';
import * as ReactRedux from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import reducer from '../../../../Store/Slices/reducer';
import axios from 'axios';
import { APIRequestParallel } from '../../../../Store/Slices/Entities/response/index';

configure({ adapter: new Adapter() });

jest.mock('axios');

describe("Tests for rendering CardGenerator-original", () => {
  let store;
  function createTestStore() {
      const store = configureStore({reducer});
      return store;
    }
    beforeEach(() => {
      store = createTestStore();
      jest.resetModules();
    });    
    const mockUseDispatch = jest.fn();
    const mockDispatch = {data: "mockdata"}

    jest.mock('react-redux', () => ({
      useDispatch: () => mockUseDispatch(mockDispatch)
   }));
    let props = {
      element: {
        name: "elename",
        isNotMultiple: ""
      },
      result : {
        elename: {test: "test"},
        image: "test",
        cardMembers: ["one"]
      },
      content: {
        layout: {
          viewType : "vType",
          onLoadApiCall: "onLoad",
          modals: ["one"],
          formType : "searchForm"
        }
      },
      contentData: {
        panelsData: {
          vType: {cards: [{
                    elements :[{
                      cardMembers: [{
                      cardElements: [{
                        panelHeader: {elements: [{nameValuePairs: ["elements"]}]},
                        panelBody: {
                        //   elements: [{
                        //   type: "panelCard",
                        //   cardMember:[{cardElements:["cardElements"]}]
                        // }]
                        "elements": [
                          {
                             "type": "panelCard",
                              nameValuePairs: ["elements"],
                              nameValidationPairs: ["elements"],
                              "cardMember": 
                                  {
                                    "cardElements": [
                                          {
                                              "type": "readOnly",
                                              nameValuePairs: "test",
                                              nameValidationPairs: "test",
                                              "name": "",
                                              "label": "Submission Date",
                                              "placement": " col-12 col-md-6 col-lg-6 mb-2",
                                              "value": "Submission",
                                              "image": "number.png",
                                              "validations":  "required",
                                              apiconfig: {APIfn: {data:"data"}}
                                          }
                                        ]
                                  },
                                  apiconfig: {APIfn: {data:"data"}}
                                  // "value": "Submission",
                                  // "name": "number",
                                  // "validations":  "required"
                                  
                              
                          }
                      ]
                      },
                        panelFooter: {elements: "elements"},
                        nameValuePairs: "test",
                        nameValidationPairs: "test",
                        // "value": "Submission",
                        // "name": "number",
                        // "validations":  "required"
                      }]
                    }], type: "panelCard"
                  }]
                  }],
                multipleColoumsCard:["one"]
                },
          display: {card: "cards"}
        }
      },
      formik: "formik"
    };

  let wrapper;
  jest.mock('../../../../Store/Slices/Entities/response/index');
  it('should render without crashing', () => {
    //axios.get.mockImplementation(() =>{return ({data: "mockdata"})});
   
    mockUseDispatch.mockReturnValue(mockDispatch);
    let obj = mockUseDispatch()
    console.log(obj)
    shallow( 
      <Provider store={store}>
          <CardGenerator {...props} />
      </Provider>);
  });
 
  
  it('should pass mount snapshot test', () => {
    mount( 
      <Provider store={store}>
          <CardGenerator {...props} />
      </Provider>);
    expect(wrapper).toMatchSnapshot();
  });

  it('should r', () => {
    //axios.get.mockImplementation(() =>{return ({data: "mockdata"})});
    mockUseDispatch.mockReturnValue(mockDispatch);
    wrapper = mount( 
      <Provider store={store}>
          <CardGenerator {...props} />
      </Provider>);
      wrapper.find('Modal').at(0).prop("parentAction")();  
  });
  it('should ', () => {
    //axios.get.mockImplementation(() =>{return ({data: "mockdata"})});
    mockUseDispatch.mockReturnValue(mockDispatch);
    wrapper = shallow( 
      <Provider store={store}>
          <CardGenerator {...props} />
      </Provider>);
  });
});
describe("Tests for rendering CardGenerator-cardInnerElement.type not correct", () => {
  let store;
  function createTestStore() {
      const store = configureStore({reducer});
      return store;
    }
    beforeEach(() => {
      store = createTestStore();
      jest.resetModules();
    });    
    const mockUseDispatch = jest.fn();
    // const mockDispatch = jest.fn();
    const mockDispatch = {data: "mockdata"}

    jest.mock('react-redux', () => ({
      useDispatch: () => mockUseDispatch.mockReturnValue(mockDispatch),
   }));
    let props = {
      element: {
        name: "elename",
        isNotMultiple: ""
      },
      result : {
        elename: {test: "test"},
        image: "test",
        cardMembers: ["one"]
      },
      content: {
        layout: {
          viewType : "vType",
          onLoadApiCall: "onLoad",
          modals: ["one"],
          formType : "searchForm"
        }
      },
      contentData: {
        panelsData: {
          vType: {cards: [{
                    elements :[{
                      cardMembers: [{
                      cardElements: [{
                        panelHeader: {elements: [{nameValuePairs: ["elements"]}]},
                        panelBody: {
                        //   elements: [{
                        //   type: "panelCard",
                        //   cardMember:[{cardElements:["cardElements"]}]
                        // }]
                        "elements": [
                          {
                             "type": "panelCardd",
                              nameValuePairs: ["elements"],
                              nameValidationPairs: ["elements"],
                              "cardMember": 
                                  {
                                    "cardElements": [
                                          {
                                              "type": "readOnly",
                                              nameValuePairs: "test",
                                              nameValidationPairs: "test",
                                              "name": "submissionDate",
                                              "label": "Submission Date",
                                              "placement": " col-12 col-md-6 col-lg-6 mb-2",
                                              "value": "",
                                              "image": "number.png",
                                              
                                          }
                                        ]
                                  },
                                  
                              
                          }
                      ]
                      },
                        panelFooter: {elements: "elements"},
                        nameValuePairs: "test",
                        nameValidationPairs: "test",
                      }]
                    }], type: "panelCard"
                  }]
                  }],
                multipleColoumsCard:["one"]
                },
          display: {card: "cards"}
        }
      },
      formik: "formik"
    };

  let wrapper;
  jest.mock('../../../../Store/Slices/Entities/response/index');
  it('should render without crashing', () => {
    //axios.get.mockImplementation(() =>{return ({data: "mockdata"})});
    mockUseDispatch.mockReturnValue(mockDispatch);
    mount( 
      <Provider store={store}>
          <CardGenerator {...props} />
      </Provider>);
  });
 
  
  it('should pass mount snapshot test', () => {
    mount( 
      <Provider store={store}>
          <CardGenerator {...props} />
      </Provider>);
    expect(wrapper).toMatchSnapshot();
  });
});


describe("Tests for rendering CardGenerator- type:blueBox", () => {
  let store;
  function createTestStore() {
      const store = configureStore({reducer});
      return store;
    }
    beforeEach(() => {
      store = createTestStore();
      jest.resetModules();
    });    

    let props = {
      element: {
        name: "elename",
        isNotMultiple: ""
      },
      result : {
        elename: {test: "test"},
        image: "test",
        cardMembers: ["one"]
      },
      content: {
        layout: {
          viewType : "vType"
        }
      },
      contentData: {
        panelsData: {
          vType: {cards: [{
                    elements :[{
                      cardMembers: [{
                      cardElements: [{
                        panelHeader: {elements: "elements"},
                        panelBody: {elements: [{
                          type: "type",
                          cardMember:[{cardElements:["cardElements"]}]
                        }]},
                        panelFooter: {elements: "elements"}
                      }]
                    }], type: "blueBox"
                  }]
                  }],
                multipleColoumsCard:["one"]
                },
          display: {card: "cards"}
        }
      }
    };
 
  let wrapper;
  
  it('should render without crashing', () => {
    mount( 
      <Provider store={store}>
          <CardGenerator {...props} />
      </Provider>);
  });
 
  
  it('should pass mount snapshot test', () => {
    mount( 
      <Provider store={store}>
          <CardGenerator {...props} />
      </Provider>);
    expect(wrapper).toMatchSnapshot();
  });

});


describe("Tests for rendering CardGenerator- !multipleColoumsCard", () => {
  let store;
  function createTestStore() {
      const store = configureStore({reducer});
      return store;
    }
    beforeEach(() => {
      store = createTestStore();
      jest.resetModules();
    });    

    let props = {
      element: {
        name: "elename",
        isNotMultiple: ""
      },
      result : {
        elename: {test: "test"},
        image: "test",
        cardMembers: ["one"]
      },
      content: {
        layout: {
          viewType : "vType"
        }
      },
      contentData: {
        panelsData: {
          vType: {cards: [{
                    elements :[{
                      cardMembers: [{
                      cardElements: [{
                        panelHeader: {elements: "elements"},
                        panelBody: {elements: [{
                          type: "type",
                          cardMember:[{cardElements:["cardElements"]}]
                        }]},
                        panelFooter: {elements: "elements"}
                      }]
                    }], 
                  }]
                  }],
                multipleColoumsCardd:["one"]
                },
          display: {card: "cards"}
        }
      }
    };
 
  let wrapper;
  
  it('should render without crashing', () => {
    mount( 
      <Provider store={store}>
          <CardGenerator {...props} />
      </Provider>);
  });
 
  
  it('should pass mount snapshot test', () => {
    mount( 
      <Provider store={store}>
          <CardGenerator {...props} />
      </Provider>);
    expect(wrapper).toMatchSnapshot();
  });

});