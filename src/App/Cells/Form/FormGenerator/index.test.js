import React from 'react'

import { configure, mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import FormGenerator from './index';
import { act } from 'react-dom/test-utils';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import reducer from '../../../../Store/Slices/reducer';
import { Link, MemoryRouter } from 'react-router-dom';
import * as redux from 'react-redux';
import axios from 'axios';
import * as $ from 'jquery';

configure({ adapter: new Adapter() });
jest.mock('axios');

window.$ = jest.fn().mockImplementation(() => {
  return {
     modal: jest.fn()
   }
});
const setup = {appConfig: jest.fn()}
Object.defineProperty(window, 'setup', setup);

// describe("Tests for rendering useFormProgress", () => {
 
//   let props = {
//     content: {
//       layout:{
//         formType: "searchForm",
//         formClassName: "test",
//         modals:["one"],
//         formSubmit: {url: "test"},
//         showNavigation: true
//       },
//       forms: { one: {skipStep: "test", innerForm: "test", path: "AddEmployee"}}
//     },
//     showTitle: true,
//     formik:{
//       values: {
//         legalEntityName: "test"
//       },
//       handleSubmit: () => {}
//     },
//     contentData: {
//       apiError: "one",
//       isStepFormSubmitted: true,
//       // stepKeys: [{AddInsured: "AddInsured" }],
//       innerFormContent: {},
//       stepKeys: ["AddInsured" ],

//       formsList: {AddInsured: {}}
//     },
//     currentStep: {AddInsured: "AddInsured"},
//     eee: {one: "one"},
//     data: {one: "one"},
//     maxLength: 5,
//     skipForm: "home",
//     skipAndGo: {one: "one"},
//     innerForm: true,
//     setSkipAndGo: () => {},
//     SetContentData: () => {},
//     updateFormData: () => {}
//   };
//   let wrapper;
  
//   it('should render without crashing', () => {
//     shallow( 
//           <useFormProgress {...props} />)
//   });
  
//   it('should pass mount snapshot test', () => {
//     shallow( 
//           <useFormProgress {...props} />)
//     expect(wrapper).toMatchSnapshot();
//   });
// });

describe("Tests for rendering FormGenerator", () => {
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
    content: {
      layout:{
        formType: "searchForm",
        formClassName: "test",
        modals:["one"],
        formSubmit: {url: "test"},
        showNavigation: true
      },
      forms: { one: {skipStep: "test", innerForm: "test", path: "AddEmployee"}}
    },
    showTitle: true,
    formik:{
      values: {
        legalEntityName: "test"
      },
      handleSubmit: () => {}
    },
    contentData: {
      apiError: "one",
      isStepFormSubmitted: true,
      // stepKeys: [{AddInsured: "AddInsured" }],
      innerFormContent: {},
      stepKeys: ["AddInsured" ],

      formsList: {AddInsured: {}}
    },
    currentStep: {AddInsured: {"true": {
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
        }
    ]
    }
  }},
    eee: {one: "one"},
    data: {one: "one"},
    maxLength: 5,
    skipForm: "home",
    skipAndGo: {one: "one"},
    innerForm: "true",
    setSkipAndGo: () => {},
    SetContentData: () => {},
    updateFormData: () => {}
  };
  let wrapper;
  
  // expect(mockDispatchFn).toHaveBeenCalled();
  it('should render without crashing', () => {
    mockUseDispatch.mockReturnValue(mockDispatch);
    $.fn.modal = jest.fn();
    act(() => {
    mount( 
      <Provider store={store}>
        <MemoryRouter >
          <FormGenerator {...props} />
        </MemoryRouter>
      </Provider>);
    })
  });
  
  it('should pass mount snapshot test', () => {
    mockUseDispatch.mockReturnValue(mockDispatch);
    $.fn.modal = jest.fn();
    act(() => {

    mount( 
      <Provider store={store}>
        <MemoryRouter >
          <FormGenerator {...props} />
        </MemoryRouter>
      </Provider>);
    });
    expect(wrapper).toMatchSnapshot();
  });

  it('should call updateFormData()', () => {
    mockUseDispatch.mockReturnValue(mockDispatch);
    $.fn.modal = jest.fn();
    act(() => {
    wrapper = mount( 
      <Provider store={store}>
        <MemoryRouter >
          <FormGenerator {...props} />
        </MemoryRouter>
      </Provider>);
    });
    act( () => {
      wrapper.find('FormSelector').at(0).prop("updateFormData")();
      wrapper.find('FormSelector').at(0).prop("SetContentData")();
      wrapper.find('FormSelector').at(0).prop("handleSubmit")();
      wrapper.find('FormSelector').at(0).prop("setMaxLength")();
      wrapper.find('FormSelector').at(0).prop("setSkipAndGo")();
      wrapper.find('FormSelector').at(0).prop("setSkipSteps")();
      wrapper.find('FormSelector').at(0).prop("setLayoutContent")();
      wrapper.find('FormSelector').at(0).prop("submiForm")();
    });
  });
  
});

describe("Tests for rendering FormGenerator-content.forms[itemKey]", () => {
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
    content: {
      layout:{
        formType: "searchForm",
        formClassName: "test",
        modals:["one"],
        formSubmit: {url: "test"},
        showNavigation: true
      },
      forms: { one: {skipStep: "test", innerForm: "", path: "AddEmployee"}}
    },
    showTitle: true,
    formik:{
      values: {
        legalEntityName: "test"
      },
      handleSubmit: () => {}
    },
    contentData: {
      apiError: "one",
      isStepFormSubmitted: true,
      // stepKeys: [{AddInsured: "AddInsured" }],
      innerFormContent: {},
      stepKeys: ["AddInsured" ],

      formsList: {AddInsured: {}}
    },
    //currentStep: {AddInsured: "AddInsured"},
    currentStep: {AddInsured: {"true": {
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
        }
    ]
    }
  }},
    eee: {one: "one"},
    data: {one: "one"},
    maxLength: 5,
    skipForm: "home",
    skipAndGo: {one: "one"},
    innerForm: true,
    setSkipAndGo: () => {},
    SetContentData: () => {},
    updateFormData: () => {}
  };
  let wrapper;
  
  it('should render without crashing', () => {
    mockUseDispatch.mockReturnValue(mockDispatch);
    $.fn.modal = jest.fn();
    act(() => {
    mount( 
      <Provider store={store}>
        <MemoryRouter >
          <FormGenerator {...props} />
        </MemoryRouter>
      </Provider>);
    })
  });
  
  it('should pass mount snapshot test', () => {
    mockUseDispatch.mockReturnValue(mockDispatch);
    $.fn.modal = jest.fn();
    act(() => {
    mount( 
      <Provider store={store}>
        <MemoryRouter >
          <FormGenerator {...props} />
        </MemoryRouter>
      </Provider>);
    });
    expect(wrapper).toMatchSnapshot();
  });

  it('should call updateFormData()', () => {
    mockUseDispatch.mockReturnValue(mockDispatch);
    $.fn.modal = jest.fn();
    act(() => {
    wrapper = mount( 
      <Provider store={store}>
        <MemoryRouter >
          <FormGenerator {...props} />
        </MemoryRouter>
      </Provider>);
    });
    act( () => {
      wrapper.find('FormSelector').at(0).prop("updateFormData")();
      wrapper.find('FormSelector').at(0).prop("SetContentData")();
      wrapper.find('FormSelector').at(0).prop("handleSubmit")();
      wrapper.find('FormSelector').at(0).prop("setMaxLength")();
      wrapper.find('FormSelector').at(0).prop("setSkipAndGo")();
      wrapper.find('FormSelector').at(0).prop("setSkipSteps")();
      wrapper.find('FormSelector').at(0).prop("setLayoutContent")();
      wrapper.find('FormSelector').at(0).prop("submiForm")();
    });
  });
  
});


// describe("Tests for rendering FormGenerator-mock dispatch", () => {
//   it('should pass mount snapshot test', () => {
//     const useDispatchSpy = jest.spyOn(redux, 'useDispatch');
//     const mockDispatchFn = jest.fn();
//     mockDispatchFn.mockReturnValue({forms:"forms"});
//     useDispatchSpy.mockReturnValue(mockDispatchFn);
//     expect(mockDispatchFn).toHaveBeenCalled();
//     //useDispatchSpy.mockClear()
//   });
//})
// describe("Tests for rendering FormGenerator-isDelete:true", () => {
//   let store;
//   function createTestStore() {
//       const store = configureStore({reducer});
//       return store;
//     }
//     beforeEach(() => {
//       store = createTestStore();
//       jest.resetModules();
//     });    
//   let props = {
//     content: {
//       layout:{
//         formType: "searchForm",
//         formClassName: "test",
//         modals:["one"],
//         formSubmit: {url: "test"},
//         showNavigation: true
//       },
//       forms: { one: {skipStep: "test", innerForm: "test", path: "AddEmployee"}}
//     },
//     showTitle: true,
//     formik:{
//       values: {
//         legalEntityName: "test"
//       },
//       handleSubmit: () => {}
//     },
//     contentData: {
//       apiError: "one",
//       isStepFormSubmitted: true,
//       stepKeys: [{AddInsured: "AddInsured" }],
//       innerFormContent: {},
//       formsList: {one: "one"}
//     },
//     currentStep: {AddInsured: "AddInsured"},
//     eee: {one: "one"},
//     data: {one: "one"},
//     maxLength: 5,
//     skipForm: "home",
//     skipAndGo: {one: "one"},
//     innerForm: true,
//     setSkipAndGo: () => {},
//     SetContentData: () => {},
//     updateFormData: () => {}
//   };
//   let wrapper;
  
//   it('should render without crashing', () => {
//     $.fn.modal = jest.fn();
//     act(() => {
//     mount( 
//       <Provider store={store}>
//         <MemoryRouter >
//           <FormGenerator {...props} />
//         </MemoryRouter>
//       </Provider>);
//     })
//   });
  
//   it('should pass mount snapshot test', () => {
//     $.fn.modal = jest.fn();
//     act(() => {

//     mount( 
//       <Provider store={store}>
//         <MemoryRouter >
//           <FormGenerator {...props} />
//         </MemoryRouter>
//       </Provider>);
//     });
//     expect(wrapper).toMatchSnapshot();
//   });

//   it('should call updateFormData()', () => {
//     $.fn.modal = jest.fn();
//     act(() => {
//     wrapper = mount( 
//       <Provider store={store}>
//         <MemoryRouter >
//           <FormGenerator {...props} />
//         </MemoryRouter>
//       </Provider>);
//     });
//     act( () => {
//       wrapper.find('FormSelector').at(0).prop("updateFormData")("","","",true);
//       wrapper.find('FormSelector').at(0).prop("SetContentData")();
//       wrapper.find('FormSelector').at(0).prop("handleSubmit")();
//       wrapper.find('FormSelector').at(0).prop("setMaxLength")();
//       wrapper.find('FormSelector').at(0).prop("setSkipAndGo")();
//       wrapper.find('FormSelector').at(0).prop("setSkipSteps")();
//       wrapper.find('FormSelector').at(0).prop("setLayoutContent")();
//       wrapper.find('FormSelector').at(0).prop("submiForm")();
//     });
//   });
  
// });

// describe("Tests for rendering FormGenerator- !content.forms[itemKey].innerForm", () => {
//   let store;
//   function createTestStore() {
//       const store = configureStore({reducer});
//       return store;
//     }
//     beforeEach(() => {
//       store = createTestStore();
//       jest.resetModules();
//     });    
//   let props = {
//     content: {
//       layout:{
//         formType: "searchForm",
//         formClassName: "test",
//         modals:["one"],
//         formSubmit: {url: "test"},
//         showNavigation: true
//       },
//       forms: { one: {skipStep: "test",  path: "AddEmployee"}}
//     },
//     showTitle: true,
//     formik:{
//       values: {
//         legalEntityName: "test"
//       },
//       handleSubmit: () => {}
//     },
//     contentData: {
//       apiError: "one",
//       isStepFormSubmitted: true,
//       stepKeys: {AddInsured: "AddInsured" },
//       innerFormContent: {},
//       formsList: {one: "one"}
//     },
//     currentStep: {AddInsured: "AddInsured"},
//     eee: {one: "one"},
//     data: {one: "one"},
//     maxLength: 5,
//     skipForm: "home",
//     skipAndGo: {one: "one"},
//     innerForm: true,
//     setSkipAndGo: () => {},
//     SetContentData: () => {},
//     updateFormData: () => {}
//   };
//   let elements = [[
//     {elementRows: [
//       {elementCols: {name: "test", value: "test", validations: "test"}},
//       {displayMode: {StepFormBuilder: "test"}},
//   ]},{placement:"test"}, {name: "test"}]];
//   let wrapper;
  
//   it('should render without crashing', () => {
//     $.fn.modal = jest.fn();
//     act(() => {
//     mount( 
//       <Provider store={store}>
//         <MemoryRouter >
//           <FormGenerator {...props} />
//         </MemoryRouter>
//       </Provider>);
//     })
//   });
  
//   it('should pass mount snapshot test', () => {
//     $.fn.modal = jest.fn();
//     act(() => {

//     mount( 
//       <Provider store={store}>
//         <MemoryRouter >
//           <FormGenerator {...props} />
//         </MemoryRouter>
//       </Provider>);
//     });
//     expect(wrapper).toMatchSnapshot();
//   });

//   it('should call updateFormData()', () => {
//     $.fn.modal = jest.fn();
//     act(() => {
//     wrapper = mount( 
//       <Provider store={store}>
//         <MemoryRouter >
//           <FormGenerator {...props} />
//         </MemoryRouter>
//       </Provider>);
//     });
//     act( () => {
//       wrapper.find('FormSelector').at(0).prop("updateFormData")();
//       //wrapper.find('FormSelector').at(0).prop("SetContentData")();
//       wrapper.find('FormSelector').at(0).prop("handleSubmit")();
//       wrapper.find('FormSelector').at(0).prop("setMaxLength")();
//       wrapper.find('FormSelector').at(0).prop("setSkipAndGo")(props.skipAndGo);
//       wrapper.find('FormSelector').at(0).prop("setSkipSteps")();
//       //wrapper.find('FormSelector').at(0).prop("setLayoutContent")();
//       wrapper.find('FormSelector').at(0).prop("submiForm")({},true,{});
//     });
//   });
  
// });

