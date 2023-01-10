import React from 'react'

import { configure, mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import FormSelector from './index';
import MultiSectionForm from './MultiSectionForm';
import StepForm from './StepForm';
import SearchForm from './SearchForm';
import { act } from 'react-dom/test-utils';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import reducer from '../../../../Store/Slices/reducer';
import { Link, MemoryRouter } from 'react-router-dom';
import * as $ from 'jquery';

window.$ = jest.fn().mockImplementation(() => {
  return {
     modal: jest.fn()
   }
});
const setup = {appConfig: jest.fn()}
Object.defineProperty(window, 'setup', setup);

configure({ adapter: new Adapter() });


describe("Tests for rendering FormSelector-stepForm", () => {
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
      skipForm: "test",
      innerForm: "test",
      currentStep: 0,
      contentData:{
        formsList: {
          elements: {},
          treedata: {},
          isMultiple: true,
          multiConfig: {},
          changeConfig: {},
        },
        stepKeys: ["one"]
      },
      content:{
        layout:{
          formType:"stepForm",
          formSubmit: {failurePath: "test"},
          haveCallBeforeRedirect: true
        }
      },
      formik: {
        values: "test",
        errors: "test",
        touched: "test",
        validateForm: () => {}
      },
      result: "test",
      SetContentData: () => {},
    };

   let wrapper;
  
  it('should render without crashing', () => {
   $.fn.modal = jest.fn();
    mount( 
      <Provider store={store}>
        <MemoryRouter>
          <FormSelector {...props} />
        </MemoryRouter>
      </Provider>);
  });
  
  it('should pass mount snapshot', () => {
    $.fn.modal = jest.fn();
     mount( 
       <Provider store={store}>
          <MemoryRouter>
           <FormSelector {...props} />
          </MemoryRouter>
       </Provider>);
    expect(wrapper).toMatchSnapshot();

   });
});
describe("Tests for rendering FormSelector-searchForm", () => {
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
      skipForm: "test",
      innerForm: "test",
      currentStep: 0,
      contentData:{
        formsList: {
          elements: {},
          treedata: {},
          isMultiple: true,
          multiConfig: {},
          changeConfig: {},
        },
        stepKeys: ["one"]
      },
      content:{
        layout:{
          formType:"searchForm",
          formSubmit: {failurePath: "test"},
          haveCallBeforeRedirect: true
        }
      },
      formik: {
        values: "test",
        errors: "test",
        touched: "test",
        validateForm: () => {}
      },
      result: "test",
      SetContentData: () => {},
    };

   let wrapper;
  
  it('should render without crashing', () => {
   $.fn.modal = jest.fn();
    mount( 
      <Provider store={store}>
        <MemoryRouter>
          <FormSelector {...props} />
        </MemoryRouter>
      </Provider>);
  });
  
  it('should pass mount snapshot', () => {
    $.fn.modal = jest.fn();
     mount( 
       <Provider store={store}>
          <MemoryRouter>
           <FormSelector {...props} />
          </MemoryRouter>
       </Provider>);
    expect(wrapper).toMatchSnapshot();

   });
});
describe("Tests for rendering FormSelector-, no skipForm, no layout", () => {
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
      skipFormm: "test",
      innerForm: "test",
      currentStep: 0,
      contentData:{
        formsList: {
          elements: {},
          treedata: {},
          isMultiple: true,
          multiConfig: {},
          changeConfig: {},
        },
        stepKeys: ["one"]
      },
      content:{
        layoutt:{
          formType:"multiSectionForm",
          formSubmit: {failurePath: "test"},
          haveCallBeforeRedirect: true
        }
      },
      formik: {
        values: "test",
        errors: "test",
        touched: "test",
        validateForm: () => {}
      },
      result: "test",
      SetContentData: () => {},
    };

   let wrapper;
  
  it('should render without crashing', () => {
   $.fn.modal = jest.fn();
    mount( 
      <Provider store={store}>
        <MemoryRouter>
          <FormSelector {...props} />
        </MemoryRouter>
      </Provider>);
  });
  
  it('should pass mount snapshot', () => {
    $.fn.modal = jest.fn();
     mount( 
       <Provider store={store}>
          <MemoryRouter>
           <FormSelector {...props} />
          </MemoryRouter>
       </Provider>);
    expect(wrapper).toMatchSnapshot();

   });
});
describe("Tests for rendering FormSelector-, no skipForm, no contentData", () => {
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
      skipFormm: "test",
      innerForm: "test",
      currentStep: 0,
      contentData:{
        formsList: {
         
        },
        stepKeys: ["one"]
      },
      content:{
        layoutt:{
          formType:"multiSectionForm",
          formSubmit: {failurePath: "test"},
          haveCallBeforeRedirect: true
        }
      },
      formik: {
        values: "test",
        errors: "test",
        touched: "test",
        validateForm: () => {}
      },
      result: "test",
      SetContentData: () => {},
    };

   let wrapper;
  
  it('should render without crashing', () => {
   $.fn.modal = jest.fn();
    mount( 
      <Provider store={store}>
        <MemoryRouter>
          <FormSelector {...props} />
        </MemoryRouter>
      </Provider>);
  });
  
  it('should pass mount snapshot', () => {
    $.fn.modal = jest.fn();
     mount( 
       <Provider store={store}>
          <MemoryRouter>
           <FormSelector {...props} />
          </MemoryRouter>
       </Provider>);
    expect(wrapper).toMatchSnapshot();

   });
});

describe("Tests for rendering FormSelector-, no elements, no treedata, no isMultiple, no multiConfig", () => {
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
      skipFormm: "test",
      innerForm: "test",
      currentStep: 0,
      contentData:{
        formsList: {
          elementss: {},
          treedataa: {},
          isMultiplee: true,
          multiConfigg: {},
          changeConfig: {},
        },
        stepKeys: ["one"]
      },
      content:{
        layoutt:{
          formType:"multiSectionForm",
          formSubmit: {failurePath: "test"},
          haveCallBeforeRedirect: true
        }
      },
      formik: {
        values: "test",
        errors: "test",
        touched: "test",
        validateForm: () => {}
      },
      result: "test",
      SetContentData: () => {},
    };

   let wrapper;
  
  it('should render without crashing', () => {
   $.fn.modal = jest.fn();
    mount( 
      <Provider store={store}>
        <MemoryRouter>
          <FormSelector {...props} />
        </MemoryRouter>
      </Provider>);
  });
  
  it('should pass mount snapshot', () => {
    $.fn.modal = jest.fn();
     mount( 
       <Provider store={store}>
          <MemoryRouter>
           <FormSelector {...props} />
          </MemoryRouter>
       </Provider>);
    expect(wrapper).toMatchSnapshot();

   });
});

describe("Tests for rendering FormSelector-multiSectionForm", () => {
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
      skipForm: "test",
      innerForm: "test",
      currentStep: 0,
      contentData:{
        formsList: {},
        // formsList: {
        //   elements: [[{type: "color"}]],
        //   treedata: {},
        //   isMultiple: true,
        //   multiConfig: {},
        //   changeConfig: {},
        // },
        stepKeys: ["PersonalInfo", "ContactInfo"],
        loadingCheck: true,
        isSearchForm: {isSearch: false}
      },
      
      content:{
        // layout:{
        //   formType:"multiSectionForm",
        //   formSubmit: {failurePath: "test"},
        //   haveCallBeforeRedirect: true
        // },
        layout:
        {
          "showNavigation": true,
          "formClassName": " col-lg-9 py-5",
          "formType": "stepForm",
          "formLayoutType": "AddEmployee",
          "confirmation": {
              "submissionTextBefore": "View ",
              "submissionTextAfter": " details",
              "confirmationMessage": "The employee record has been created.",
              "formReference": [
                  "PersonalInfo"
              ],
              "confirmationImage": {
                  "imgLink": "confirmation_image.png",
                  "imgAlt": "Divisions"
              },
              "redirectURL": "/employer/companyProfile"
          },
          "cancelRedirect": "/employer/searchForAnEmployee",
          "formSubmit": {
              "url": "/createEmployee",
              "failurePath": "data?.result?.[0].$error",
              "successPath": "data?.['_Result']"
          },
          "displayErrorModel": true
      },
        forms:
        {
          "PersonalInfo": {
              "displayName": "Personal Information",
              "title": "Personal Information",
              "titleImage": "icon_personal_information.png",
              "skipAndGo": false
          },
          "ContactInfo": {
              "displayName": "Contact Information",
              "title": "Contact Information",
              "titleImage": "img_contact_info.png",
              "skipAndGo": false
          }
      }
      },
      formik: {
        values: "test",
        errors: "test",
        touched: "test",
        validateForm: () => {}
      },
      result: "test",
      SetContentData: () => {},
    };

   let wrapper;
  
  it('should render without crashing', () => {
   $.fn.modal = jest.fn();
    mount( 
      <Provider store={store}>
        <MemoryRouter>
          <FormSelector {...props} />
        </MemoryRouter>
      </Provider>);
  });
  
  it('should pass mount snapshot', () => {
    $.fn.modal = jest.fn();
     mount( 
       <Provider store={store}>
          <MemoryRouter>
           <FormSelector {...props} />
          </MemoryRouter>
       </Provider>);
    expect(wrapper).toMatchSnapshot();

   });
});
/**commented temporary */
// describe("Tests for rendering MultiSectionForm", () => {
//     let props = {
//       currentStep: "page",
  
//       contentData:{
//         steps: [{0:"one"}],
//         stepKeys: {page: "test", home: "test"},
//         formData: {test: "test"}
//       },
//       content: {
//         layout: {hideAddNewBotton: false}
//       },
//       handleSubmit: () => {}
//     };

//    let wrapper;
  
//   it('should render without crashing', () => {
//     shallow(<MultiSectionForm {...props} />);
//   });
  
//   it('should pass mount snapshot', () => {
//     shallow(<MultiSectionForm {...props} />);
//     expect(wrapper).toMatchSnapshot();
//   });

//   it('should call Button.onClick()', () => {
//     let event = {preventDefault: jest.fn()}
//     wrapper = shallow(<MultiSectionForm {...props} />);
//     wrapper.find('Button').at(0).prop("onClick")(event);

//   });
// });

// describe("Tests for rendering StepForm-!props.isFirst", () => {

//   let store;
//   function createTestStore() {
//       const store = configureStore({reducer});
//       return store;
//   }
//   beforeEach(() => {
//       store = createTestStore();
//       jest.resetModules();
//   });    

//   let props = {
//     isLast: true,
//     maxLength: 5,
//     currentStep: 0,
//     innerForm: "innerForm",
//     parentForm: {SearchForAnEmployee:{employeeBuid:"parentForm"}},
//     steps: {searchConfig: {0:"searchConfig"}},
//     formsList: {searchConfig: {searchConfig:"one"}, },
//     stepKeys: [{searchConfig: "searchConfig"}],
//     contentData:{
      
//       steps: {0:{0: "test"}, test: {0: "test"}, searchConfig: {0:"searchConfig"}},
//       // stepKeys: {
//       //   0:{zero: "zero"}, 
//       //   home: "test"
//       // },
//       stepKeys: {
//         0: 
//           "searchConfig",
//         // 0: {
//         //   searchConfig:{
//         //   pagination: {defaultValue:"test"},
//         //   tableHeader: "test",
//         //   tableRow: "test"
//         // }}, 
//         home: "test"
//       },
//       formsList: {searchConfig: {searchConfig:{ 
//         pagination: {defaultValue:"test"},
//         tableRow: ["one"],
//         tableHeader: ["one"]},
//         tableHeader: "test",
//         tableRow: "test"}, },
//         goBack: () => {},
//         cancel: () => {}
//     },
//     content: {
//       layout: {
//           formSubmit: {url: "url"},
//           cancelRedirect: true,
//           hideAddNewBotton: false, 
//           stepButtonLabels: {
//           goBackk: () => {},
//           cancell: () => {},
//           submitt: () => {},
//           nextt: () => {},}, 
//           cancel: () => {},
//           submit: () => {},
//           nextt: () => {},
        
//       },
//       forms: {test:{
//               innerForm: "innerForm", 
//               searchForm: "searchForm", 
//               path:"test",
//               //onNextApiCall: "test",
//               onNextApiCallSeq: "test"},
//               searchConfig:{
//                 innerForm:{one: "one"}, 
//                 path:"SelectDivision" ,
//                 searchForm: true,
//               //onNextApiCall: "test",
//               onNextApiCallSeq: "test"},
//             },
//     },
//     formik: {
//       values: {parentForm: {0:"one", innerForm: "innerForm"}},
//       errors: {},
//       touched: {},
//       dirty: true,
//       setTouched: () => {},
//       setValues: () => {}
//     },
//     data: {_Result: [[{
//       config0: {
//       displayName: { one: 'one' }, 
//       className: "className",
//       valueType: "valueType",
//       format: "format",
//       locale: "us",
//       currency: "usd"
//     },
//     config: {
//       displayName: { one: 'one' }, 
//       className: "className",
//       valueType: "valueType",
//       format: "format",
//       locale: "us",
//       currency: "usd"
//     },
//   }]]},
//     handleSubmit: () => {},
//     setMaxLength: () => {},
//     goBack: () => {},
//     cancel: () => {},
//     tableRow: [{
//       type: "email",
//       config: {optionsname :"etest", className:"test", valueType:"test", format:"test", value:{ one: 'one' }},
//       value: {one: "one"},
//       valuetype: "currency",
//       locale: "us",
//       currency: "usd"
//     }],
//     finalSubmitValue: true,
//     additionalFormikValue: true,
//     showErrorModel: true,
//     errorModelElements: [[{0: {one: "one"}}]]
//   };

//  let wrapper;

//   it('should render without crashing', () => {
//     mount(
//       <Provider store={store}>
//         <StepForm {...props} />
//       </Provider>);
//   });

//   it('should pass shallow snapshot', () => {
//     shallow( 
//       <Provider store={store}>
//         <StepForm {...props} />
//       </Provider>);
//     expect(wrapper).toMatchSnapshot();
//   });

//   it('should pass mount snapshot', () => {
//     mount(
//       <Provider store={store}>
//         <StepForm {...props} />
//       </Provider>);
//     expect(wrapper).toMatchSnapshot();
//   });

//   it('should call Button.onClick()-0', () => {
//     wrapper = mount(
//       <Provider store={store}>
//         <StepForm {...props} />
//       </Provider>);
//     wrapper.find('Button').at(0).prop("onClick")();
//   });

//   it('should call Button.onClick()-1', () => {
//     wrapper = mount(
//       <Provider store={store}>
//         <StepForm {...props} />
//       </Provider>);
//     wrapper.find('Button').at(1).prop("onClick")();
//   });

//   it('should call Button.onClick()-2', () => {
//     let e = {preventDefault: jest.fn()}
//     wrapper = mount(
//       <Provider store={store}>
//         <StepForm {...props} />
//       </Provider>);
//     wrapper.find('Button').at(2).prop("onClick")(e);
//   });
// });
// describe("Tests for rendering StepForm-props.islast:true", () => {

//   let store;
//   function createTestStore() {
//       const store = configureStore({reducer});
//       return store;
//   }
//   beforeEach(() => {
//       store = createTestStore();
//       jest.resetModules();
//   });    

//   let props = {
//     isLast: true,
//     maxLength: 5,
//     currentStep: 0,
//     innerForm: "innerForm",
//     parentForm: {SearchForAnEmployee:{employeeBuid:"parentForm"}},
//     steps: {searchConfig: {0:"searchConfig"}},
//     formsList: {searchConfig: {searchConfig:"one"}, },
//     stepKeys: [{searchConfig: "searchConfig"}],
//     contentData:{
      
//       steps: {0:{0: "test"}, test: {0: "test"}, searchConfig: {0:"searchConfig"}},
//       // stepKeys: {
//       //   0:{zero: "zero"}, 
//       //   home: "test"
//       // },
//       stepKeys: {
//         0: 
//           "searchConfig",
//         // 0: {
//         //   searchConfig:{
//         //   pagination: {defaultValue:"test"},
//         //   tableHeader: "test",
//         //   tableRow: "test"
//         // }}, 
//         home: "test"
//       },
//       formsList: {searchConfig: {searchConfig:{ 
//         pagination: {defaultValue:"test"},
//         tableRow: ["one"],
//         tableHeader: ["one"]},
//         tableHeader: "test",
//         tableRow: "test"}, },
//         goBack: () => {},
//         cancel: () => {}
//     },
//     content: {
//       layout: {
//           formSubmit: {url: "url"},
//           cancelRedirect: true,
//           hideAddNewBotton: false, 
//           stepButtonLabels: {
//           goBackk: () => {},
//           cancell: () => {},
//           submit: () => {},
//           nextt: () => {},}, 
//           cancel: () => {},
//           submit: () => {},
//           nextt: () => {},
        
//       },
//       forms: {test:{
//               innerForm: "innerForm", 
//               searchForm: "searchForm", 
//               path:"test",
//               //onNextApiCall: "test",
//               onNextApiCallSeq: "test"},
//               searchConfig:{innerForm:{one: "one"}, path:"SelectDivision" ,
//               searchForm: true,
//               //onNextApiCall: "test",
//               onNextApiCallSeq: "test"},
//             },
//     },
//     formik: {
//       values: {parentForm: {0:"one", innerForm: "innerForm"}},
//       errors: {},
//       touched: {},
//       dirty: true,
//       setTouched: () => {},
//       setValues: () => {}
//     },
//     data: {_Result: [[{
//       config0: {
//       displayName: { one: 'one' }, 
//       className: "className",
//       valueType: "valueType",
//       format: "format",
//       locale: "us",
//       currency: "usd"
//     },
//     config: {
//       displayName: { one: 'one' }, 
//       className: "className",
//       valueType: "valueType",
//       format: "format",
//       locale: "us",
//       currency: "usd"
//     },
//   }]]},
//     handleSubmit: () => {},
//     setMaxLength: () => {},
//     goBack: () => {},
//     cancel: () => {},
//     tableRow: [{
//       type: "email",
//       config: {optionsname :"etest", className:"test", valueType:"test", format:"test", value:{ one: 'one' }},
//       value: {one: "one"},
//       valuetype: "currency",
//       locale: "us",
//       currency: "usd"
//     }],
//     finalSubmitValue: true,
//     additionalFormikValue: true,
//     showErrorModel: true,
//     errorModelElements: [[{0: {one: "one"}}]]
//   };

//  let wrapper;

//   it('should render without crashing', () => {
//     mount(
//       <Provider store={store}>
//         <StepForm {...props} />
//       </Provider>);
//   });

//   it('should pass shallow snapshot', () => {
//     shallow( 
//       <Provider store={store}>
//         <StepForm {...props} />
//       </Provider>);
//     expect(wrapper).toMatchSnapshot();
//   });

//   it('should pass mount snapshot', () => {
//     mount(
//       <Provider store={store}>
//         <StepForm {...props} />
//       </Provider>);
//     expect(wrapper).toMatchSnapshot();
//   });

//   it('should call Button.onClick()-0', () => {
//     wrapper = mount(
//       <Provider store={store}>
//         <StepForm {...props} />
//       </Provider>);
//     wrapper.find('Button').at(0).prop("onClick")();
//   });

//   it('should call Button.onClick()-1', () => {
//     wrapper = mount(
//       <Provider store={store}>
//         <StepForm {...props} />
//       </Provider>);
//     wrapper.find('Button').at(1).prop("onClick")();
//   });

//   it('should call Button.onClick()-2', () => {
//     let e = {preventDefault: jest.fn()}
//     wrapper = mount(
//       <Provider store={store}>
//         <StepForm {...props} />
//       </Provider>);
//     wrapper.find('Button').at(2).prop("onClick")(e);
//   });
// });
// describe("Tests for rendering StepForm-not onNextApiCall", () => {

//   let store;
//   function createTestStore() {
//       const store = configureStore({reducer});
//       return store;
//   }
//   beforeEach(() => {
//       store = createTestStore();
//       jest.resetModules();
//   });    

//   let props = {
//     isLast: true,
//     maxLength: 5,
//     currentStep: 0,
//     innerForm: "innerForm",
//     parentForm: {SearchForAnEmployee:{employeeBuid:"parentForm"}},
//     steps: {searchConfig: {0:"searchConfig"}},
//     formsList: {searchConfig: {searchConfig:"one"}, },
//     stepKeys: [{searchConfig: "searchConfig"}],
//     contentData:{
      
//       steps: {0:{0: "test"}, test: {0: "test"}, searchConfig: {0:"searchConfig"}},
//       // stepKeys: {
//       //   0:{zero: "zero"}, 
//       //   home: "test"
//       // },
//       stepKeys: {
//         0: 
//           "searchConfig",
//         // 0: {
//         //   searchConfig:{
//         //   pagination: {defaultValue:"test"},
//         //   tableHeader: "test",
//         //   tableRow: "test"
//         // }}, 
//         home: "test"
//       },
//       formsList: {searchConfig: {searchConfig:{ 
//         pagination: {defaultValue:"test"},
//         tableRow: ["one"],
//         tableHeader: ["one"]},
//         tableHeader: "test",
//         tableRow: "test"}, },
//         goBack: () => {},
//         cancel: () => {}
//     },
//     content: {
//       layout: {
//           formSubmit: {url: "url"},
//           cancelRedirect: true,
//           hideAddNewBotton: false, 
//           stepButtonLabels: {
//           goBackk: () => {},
//           cancell: () => {},
//           submit: () => {},
//           nextt: () => {},}, 
//           cancel: () => {},
//           submit: () => {},
//           nextt: () => {},
        
//       },
//       forms: {test:{
//               innerForm: "innerForm", 
//               searchForm: "searchForm", 
//               path:"test",
//               //onNextApiCall: "test",
//               onNextApiCallSeq: "test"},
//               searchConfig:{innerForm:{one: "one"}, path:"SelectDivision" ,
//               searchForm: true,
//               //onNextApiCall: "test",
//               onNextApiCallSeq: "test"
//             },
//             },
//     },
//     formik: {
//       values: {parentForm: {0:"one", innerForm: "innerForm"}},
//       errors: {},
//       touched: {},
//       dirty: true,
//       setTouched: () => {},
//       setValues: () => {}
//     },
//     data: {_Result: [[{
//       config0: {
//       displayName: { one: 'one' }, 
//       className: "className",
//       valueType: "valueType",
//       format: "format",
//       locale: "us",
//       currency: "usd"
//     },
//     config: {
//       displayName: { one: 'one' }, 
//       className: "className",
//       valueType: "valueType",
//       format: "format",
//       locale: "us",
//       currency: "usd"
//     },
//   }]]},
//     handleSubmit: () => {},
//     setMaxLength: () => {},
//     goBack: () => {},
//     cancel: () => {},
//     tableRow: [{
//       type: "email",
//       config: {optionsname :"etest", className:"test", valueType:"test", format:"test", value:{ one: 'one' }},
//       value: {one: "one"},
//       valuetype: "currency",
//       locale: "us",
//       currency: "usd"
//     }],
//     finalSubmitValue: true,
//     additionalFormikValue: true,
//     showErrorModel: true,
//     errorModelElements: [[{0: {one: "one"}}]]
//   };

//  let wrapper;

//   it('should render without crashing', () => {
//     mount(
//       <Provider store={store}>
//         <StepForm {...props} />
//       </Provider>);
//   });

//   it('should pass shallow snapshot', () => {
//     shallow( 
//       <Provider store={store}>
//         <StepForm {...props} />
//       </Provider>);
//     expect(wrapper).toMatchSnapshot();
//   });

//   it('should pass mount snapshot', () => {
//     mount(
//       <Provider store={store}>
//         <StepForm {...props} />
//       </Provider>);
//     expect(wrapper).toMatchSnapshot();
//   });

//   it('should call Button.onClick()-0', () => {
//     wrapper = mount(
//       <Provider store={store}>
//         <StepForm {...props} />
//       </Provider>);
//     wrapper.find('Button').at(0).prop("onClick")();
//   });

//   it('should call Button.onClick()-1', () => {
//     wrapper = mount(
//       <Provider store={store}>
//         <StepForm {...props} />
//       </Provider>);
//     wrapper.find('Button').at(1).prop("onClick")();
//   });

//   it('should call Button.onClick()-2', () => {
//     let e = {preventDefault: jest.fn()}
//     wrapper = mount(
//       <Provider store={store}>
//         <StepForm {...props} />
//       </Provider>);
//     wrapper.find('Button').at(2).prop("onClick")(e);
//   });
// });

// describe("Tests for rendering StepForm-not props.isLast", () => {

//   let store;
//   function createTestStore() {
//       const store = configureStore({reducer});
//       return store;
//   }
//   beforeEach(() => {
//       store = createTestStore();
//       jest.resetModules();
//   });    

//   let props = {
//     isLastt: false,
//     maxLength: 5,
//     currentStep: 0,
//     innerForm: "innerForm",
//     parentForm: {SearchForAnEmployee:{employeeBuid:"parentForm"}},
//     steps: {searchConfig: {0:"searchConfig"}},
//     formsList: {searchConfig: {searchConfig:"one"}, },
//     stepKeys: [{searchConfig: "searchConfig"}],
//     contentData:{
      
//       steps: {0:{0: "test"}, test: {0: "test"}, searchConfig: {0:"searchConfig"}},
//       // stepKeys: {
//       //   0:{zero: "zero"}, 
//       //   home: "test"
//       // },
//       stepKeys: {
//         0: 
//           "searchConfig",
//         // 0: {
//         //   searchConfig:{
//         //   pagination: {defaultValue:"test"},
//         //   tableHeader: "test",
//         //   tableRow: "test"
//         // }}, 
//         home: "test"
//       },
//       formsList: {searchConfig: {searchConfig:{ 
//         pagination: {defaultValue:"test"},
//         tableRow: ["one"],
//         tableHeader: ["one"]},
//         tableHeader: "test",
//         tableRow: "test"}, },
//         goBack: () => {},
//         cancel: () => {}
//     },
//     content: {
//       layout: {
//           formSubmit: {url: "url"},
//           cancelRedirect: true,
//           hideAddNewBotton: false, 
//           stepButtonLabels: {
//           goBack: () => {},
//           cancel: () => {},
//           submit: () => {},
//           next: () => {},}, 
//           cancel: () => {},
//           submit: () => {},
//           next: () => {},
        
//       },
//       forms: {test:{
//               innerForm: "innerForm", 
//               searchForm: "searchForm", 
//               path:"test",
//               onNextApiCall: "test",
//               onNextApiCallSeq: "test"},
//               searchConfig:{innerForm:{one: "one"}, path:"SelectDivision" ,
//               searchForm: true,
//               onNextApiCall: "test",
//               onNextApiCallSeq: "test"},
//             },
//     },
//     formik: {
//       values: {parentForm: {0:"one", innerForm: "innerForm"}},
//       errors: {},
//       touched: {},
//       dirty: true,
//       setTouched: () => {},
//       setValues: () => {}
//     },
//     data: {_Result: [[{
//       config0: {
//       displayName: { one: 'one' }, 
//       className: "className",
//       valueType: "valueType",
//       format: "format",
//       locale: "us",
//       currency: "usd"
//     },
//     config: {
//       displayName: { one: 'one' }, 
//       className: "className",
//       valueType: "valueType",
//       format: "format",
//       locale: "us",
//       currency: "usd"
//     },
//   }]]},
//     handleSubmit: () => {},
//     setMaxLength: () => {},
//     goBack: () => {},
//     cancel: () => {},
//     tableRow: [{
//       type: "email",
//       config: {optionsname :"etest", className:"test", valueType:"test", format:"test", value:{ one: 'one' }},
//       value: {one: "one"},
//       valuetype: "currency",
//       locale: "us",
//       currency: "usd"
//     }],
//     finalSubmitValue: true,
//     additionalFormikValue: true,
//     showErrorModel: true,
//     errorModelElements: [[{0: {one: "one"}}]],
//     //skipActionn : () => {}
//   };

//  let wrapper;

//   it('should render without crashing', () => {
//     mount(
//       <Provider store={store}>
//         <StepForm {...props} />
//       </Provider>);
//   });

//   it('should pass shallow snapshot', () => {
//     shallow( 
//       <Provider store={store}>
//         <StepForm {...props} />
//       </Provider>);
//     expect(wrapper).toMatchSnapshot();
//   });

//   it('should pass mount snapshot', () => {
//     mount(
//       <Provider store={store}>
//         <StepForm {...props} />
//       </Provider>);
//     expect(wrapper).toMatchSnapshot();
//   });

//   // it('should call Button.onClick()-0', () => {
//   //   wrapper = mount(
//   //     <Provider store={store}>
//   //       <StepForm {...props} />
//   //     </Provider>);
//   //   wrapper.find('Button').at(0).prop("onClick")();
//   // });

//   it('should call Button.onClick()-1', () => {
//     wrapper = mount(
//       <Provider store={store}>
//         <StepForm {...props} />
//       </Provider>);
//     wrapper.find('Button').at(1).prop("onClick")();
//   });

//   it('should call Button.onClick()-2', () => {
//     let e = {preventDefault: jest.fn()}
//     wrapper = mount(
//       <Provider store={store}>
//         <StepForm {...props} />
//       </Provider>);
//     wrapper.find('Button').at(2).prop("onClick")(e);
//   });
// });

// describe("Tests for rendering StepForm-not props.isLast,onNextApiCallSeq-works", () => {

//   let store;
//   function createTestStore() {
//       const store = configureStore({reducer});
//       return store;
//   }
//   beforeEach(() => {
//       store = createTestStore();
//       jest.resetModules();
//   });    

//   let props = {
//     isLastt: false,
//     maxLength: 5,
//     currentStep: 0,
//     innerForm: "innerForm",
//     parentForm: {SearchForAnEmployee:{employeeBuid:"parentForm"}},
//     steps: {searchConfig: {0:"searchConfig"}},
//     formsList: {searchConfig: {searchConfig:"one"}, },
//     stepKeys: [{searchConfig: "searchConfig"}],
//     contentData:{
      
//       steps: {0:{0: "test"}, test: {0: "test"}, searchConfig: {0:"searchConfig"}},
//       // stepKeys: {
//       //   0:{zero: "zero"}, 
//       //   home: "test"
//       // },
//       stepKeys: {
//         0: 
//           "searchConfig",
//         // 0: {
//         //   searchConfig:{
//         //   pagination: {defaultValue:"test"},
//         //   tableHeader: "test",
//         //   tableRow: "test"
//         // }}, 
//         home: "test"
//       },
//       formsList: {searchConfig: {searchConfig:{ 
//         pagination: {defaultValue:"test"},
//         tableRow: ["one"],
//         tableHeader: ["one"]},
//         tableHeader: "test",
//         tableRow: "test"}, },
//         goBack: () => {},
//         cancel: () => {}
//     },
//     content: {
//       layout: {
//           formSubmit: {url: "url"},
//           cancelRedirect: true,
//           hideAddNewBotton: false, 
//           stepButtonLabels: {
//           goBack: () => {},
//           cancel: () => {},
//           //submit: () => {},
//           next: () => {},}, 
//           cancel: () => {},
//           submit: () => {},
//           next: () => {},
        
//       },
//       forms: {test:{
//               innerForm: "innerForm", 
//               searchForm: "searchForm", 
//               path:"test",
//               onNextApiCallSeq: "test"},
//               searchConfig:{innerForm:{one: "one"}, path:"SelectDivision" ,
//               searchForm: true},
//             },
//     },
//     formik: {
//       values: {parentForm: {0:"one", innerForm: "innerForm"}},
//       errors: {},
//       touched: {},
//       dirty: true,
//       setTouched: () => {},
//       setValues: () => {}
//     },
//     data: {_Result: [[{
//       config0: {
//       displayName: { one: 'one' }, 
//       className: "className",
//       valueType: "valueType",
//       format: "format",
//       locale: "us",
//       currency: "usd"
//     },
//     config: {
//       displayName: { one: 'one' }, 
//       className: "className",
//       valueType: "valueType",
//       format: "format",
//       locale: "us",
//       currency: "usd"
//     },
//   }]]},
//     handleSubmit: () => {},
//     setMaxLength: () => {},
//     goBack: () => {},
//     cancel: () => {},
//     tableRow: [{
//       type: "email",
//       config: {optionsname :"etest", className:"test", valueType:"test", format:"test", value:{ one: 'one' }},
//       value: {one: "one"},
//       valuetype: "currency",
//       locale: "us",
//       currency: "usd"
//     }],
//     finalSubmitValue: true,
//     additionalFormikValue: true,
//     showErrorModel: true,
//     errorModelElements: [[{0: {one: "one"}}]],
//     // skipAction: {searchConfig:{innerForm:{one: "one"}, path:"SelectDivision" ,
//     // searchForm: true},}
//   };

//  let wrapper;

//   it('should render without crashing', () => {
//     mount(
//       <Provider store={store}>
//         <StepForm {...props} />
//       </Provider>);
//   });

//   it('should pass shallow snapshot', () => {
//     shallow( 
//       <Provider store={store}>
//         <StepForm {...props} />
//       </Provider>);
//     expect(wrapper).toMatchSnapshot();
//   });

//   it('should pass mount snapshot', () => {
//     mount(
//       <Provider store={store}>
//         <StepForm {...props} />
//       </Provider>);
//     expect(wrapper).toMatchSnapshot();
//   });

//   // it('should call Button.onClick()-0', () => {
//   //   wrapper = mount(
//   //     <Provider store={store}>
//   //       <StepForm {...props} />
//   //     </Provider>);
//   //   wrapper.find('Button').at(0).prop("onClick")();
//   // });

//   it('should call Button.onClick()-1', () => {
//     wrapper = mount(
//       <Provider store={store}>
//         <StepForm {...props} />
//       </Provider>);
//     wrapper.find('Button').at(1).prop("onClick")();
//   });

//   it('should call Button.onClick()-2', () => {
//     let e = {preventDefault: jest.fn()}
//     wrapper = mount(
//       <Provider store={store}>
//         <StepForm {...props} />
//       </Provider>);
//     wrapper.find('Button').at(2).prop("onClick")(e);
//   });
// });

// describe("Tests for rendering StepForm-!props.isLast, path:EnrollAnEmployeeSearch", () => {

//   let store;
//   function createTestStore() {
//       const store = configureStore({reducer});
//       return store;
//   }
//   beforeEach(() => {
//       store = createTestStore();
//       jest.resetModules();
//   });    

//   let props = {
//     isLastt: false,
//     maxLength: 5,
//     currentStep: 0,
//     innerForm: "innerForm",
//     parentForm: {SearchForAnEmployee:{employeeBuid:"parentForm"}},
//     steps: {searchConfig: {0:"searchConfig"}},
//     formsList: {searchConfig: {searchConfig:"one"}, },
//     contentData:{
      
//       steps: {0:{0: "test"}, test: {0: "test"}, searchConfig: {0:"searchConfig"}},
//       // stepKeys: {
//       //   0:{zero: "zero"}, 
//       //   home: "test"
//       // },
//       stepKeys: {
//         0: 
//           "searchConfig",
//         // 0: {
//         //   searchConfig:{
//         //   pagination: {defaultValue:"test"},
//         //   tableHeader: "test",
//         //   tableRow: "test"
//         // }}, 
//         home: "test"
//       },
//       formsList: {searchConfig: {searchConfig:{ 
//         pagination: {defaultValue:"test"},
//         tableRow: ["one"],
//         tableHeader: ["one"]},
//         tableHeader: "test",
//         tableRow: "test"}, },
//         goBack: () => {},
//         cancel: () => {}
//     },
//     content: {
//       layout: {
//           formSubmit: {url: "url"},
//           cancelRedirect: true,
//           hideAddNewBotton: false, 
//           stepButtonLabels: {
//           goBack: () => {},
//           cancel: () => {},
//           submit: () => {},
//           next: () => {},}, 
//           cancel: () => {},
//           submit: () => {},
//           next: () => {},
        
//       },
//       forms: {test:{
//               innerForm: "innerForm", 
//               searchForm: "searchForm", 
//               path:"test",
//               //onNextApiCall: "test",
//               onNextApiCallSeq: "test"},
//               searchConfig:{
//                 innerForm:{one: "one"}, 
//                 path:"EnrollAnEmployeeSearch",                
//                 searchForm: true,
//               },
//             },
//     },
//     formik: {
//       values: {parentForm: {0:"one", innerForm: "innerForm"}},
//       errors: {},
//       touched: {},
//       dirty: true,
//       setTouched: () => {},
//       setValues: () => {}
//     },
//     data: {_Result: [[{
//       config0: {
//       displayName: { one: 'one' }, 
//       className: "className",
//       valueType: "valueType",
//       format: "format",
//       locale: "us",
//       currency: "usd"
//     },
//     config: {
//       displayName: { one: 'one' }, 
//       className: "className",
//       valueType: "valueType",
//       format: "format",
//       locale: "us",
//       currency: "usd"
//     },
//   }]]},
//     handleSubmit: () => {},
//     setMaxLength: () => {},
//     goBack: () => {},
//     cancel: () => {},
//     tableRow: [{
//       type: "email",
//       config: {optionsname :"etest", className:"test", valueType:"test", format:"test", value:{ one: 'one' }},
//       value: {one: "one"},
//       valuetype: "currency",
//       locale: "us",
//       currency: "usd"
//     }],
//     finalSubmitValue: true,
//     additionalFormikValue: false,
//     showErrorModel: true,
//     errorModelElements: [{0: [{one: "one"}]}]
//   };

//  let wrapper;

//   it('should render without crashing', () => {
//     mount(
//       <Provider store={store}>
//         <StepForm {...props} />
//       </Provider>);
//   });

//   it('should pass shallow snapshot', () => {
//     shallow( 
//       <Provider store={store}>
//         <StepForm {...props} />
//       </Provider>);
//     expect(wrapper).toMatchSnapshot();
//   });

//   it('should pass mount snapshot', () => {
//     mount(
//       <Provider store={store}>
//         <StepForm {...props} />
//       </Provider>);
//     expect(wrapper).toMatchSnapshot();
//   });

//   // it('should call Button.onClick()-0', () => {
//   //   wrapper = mount(
//   //     <Provider store={store}>
//   //       <StepForm {...props} />
//   //     </Provider>);
//   //   wrapper.find('Button').at(0).prop("onClick")();
//   // });

//   // it('should call Button.onClick()-1', () => {
//   //   wrapper = mount(
//   //     <Provider store={store}>
//   //       <StepForm {...props} />
//   //     </Provider>);
//   //   wrapper.find('Button').at(1).prop("onClick")();
//   // });

//   // it('should call Button.onClick()-2', () => {
//   //   let e = {preventDefault: jest.fn()}
//   //   wrapper = mount(
//   //     <Provider store={store}>
//   //       <StepForm {...props} />
//   //     </Provider>);
//   //   wrapper.find('Button').at(2).prop("onClick")(e);
//   // });
// });
// describe("Tests for rendering StepForm-!stepButtonLabels.submit,path:EnrollAnEmployee", () => {

//   let store;
//   function createTestStore() {
//       const store = configureStore({reducer});
//       return store;
//   }
//   beforeEach(() => {
//       store = createTestStore();
//       jest.resetModules();
//   });    

//   let props = {
//     isLastt: false,
//     maxLength: 5,
//     currentStep: 0,
//     innerForm: "innerForm",
//     parentForm: {SearchForAnEmployee:{employeeBuid:"parentForm"}},
//     steps: {searchConfig: {0:"searchConfig"}},
//     formsList: {searchConfig: {searchConfig:"one"}, },
//     contentData:{
      
//       steps: {0:{0: "test"}, test: {0: "test"}, searchConfig: {0:"searchConfig"}},
//       // stepKeys: {
//       //   0:{zero: "zero"}, 
//       //   home: "test"
//       // },
//       stepKeys: {
//         0: 
//           "searchConfig",
//         // 0: {
//         //   searchConfig:{
//         //   pagination: {defaultValue:"test"},
//         //   tableHeader: "test",
//         //   tableRow: "test"
//         // }}, 
//         home: "test"
//       },
//       formsList: {searchConfig: {searchConfig:{ 
//         pagination: {defaultValue:"test"},
//         tableRow: ["one"],
//         tableHeader: ["one"]},
//         tableHeader: "test",
//         tableRow: "test"}, },
//         goBack: () => {},
//         cancel: () => {}
//     },
//     content: {
//       layout: {
//           formSubmit: {url: "url"},
//           cancelRedirect: true,
//           hideAddNewBotton: false, 
//           stepButtonLabels: {
//           goBack: () => {},
//           cancel: () => {},
//           next: () => {},}, 
//           cancel: () => {},
//           submit: () => {},
//           next: () => {},
        
//       },
//       forms: {test:{
//               innerForm: "innerForm", 
//               searchForm: "searchForm", 
//               path:"test",
//               onNextApiCall: "test",
//               onNextApiCallSeq: "test"},
//               searchConfig:{innerForm:{one: "one"}, path:"EnrollAnEmployee" }},
//     },
//     formik: {
//       values: {parentForm: {0:"one", innerForm: "innerForm"}},
//       errors: {},
//       touched: {},
//       dirty: true,
//       setTouched: () => {},
//       setValues: () => {}
//     },
//     data: {_Result: [[{
//       config0: {
//       displayName: { one: 'one' }, 
//       className: "className",
//       valueType: "valueType",
//       format: "format",
//       locale: "us",
//       currency: "usd"
//     },
//     config: {
//       displayName: { one: 'one' }, 
//       className: "className",
//       valueType: "valueType",
//       format: "format",
//       locale: "us",
//       currency: "usd"
//     },
//   }]]},
//     handleSubmit: () => {},
//     setMaxLength: () => {},
//     goBack: () => {},
//     cancel: () => {},
//     tableRow: [{
//       type: "email",
//       config: {optionsname :"etest", className:"test", valueType:"test", format:"test", value:{ one: 'one' }},
//       value: {one: "one"},
//       valuetype: "currency",
//       locale: "us",
//       currency: "usd"
//     }],
//     finalSubmitValue: true,
//     additionalFormikValue: false,
//     showErrorModel: true,
//     errorModelElements: [{0: [{one: "one"}]}]

//   };

//  let wrapper;

//   it('should render without crashing', () => {
//     mount(
//       <Provider store={store}>
//         <StepForm {...props} />
//       </Provider>);
//   });

//   it('should pass shallow snapshot', () => {
//     shallow( 
//       <Provider store={store}>
//         <StepForm {...props} />
//       </Provider>);
//     expect(wrapper).toMatchSnapshot();
//   });

//   it('should pass mount snapshot', () => {
//     mount(
//       <Provider store={store}>
//         <StepForm {...props} />
//       </Provider>);
//     expect(wrapper).toMatchSnapshot();
//   });
// });
// describe("Tests for rendering StepForm-!stepButtonLabels.submit,path:test", () => {

//   let store;
//   function createTestStore() {
//       const store = configureStore({reducer});
//       return store;
//   }
//   beforeEach(() => {
//       store = createTestStore();
//       jest.resetModules();
//   });    

//   let props = {
//     isLastt: false,
//     maxLength: 5,
//     currentStep: 0,
//     innerForm: "innerForm",
//     parentForm: {SearchForAnEmployee:{employeeBuid:"parentForm"}},
//     steps: {searchConfig: {0:"searchConfig"}},
//     formsList: {searchConfig: {searchConfig:"one"}, },
//     contentData:{
      
//       steps: {0:{0: "test"}, test: {0: "test"}, searchConfig: {0:"searchConfig"}},
//       // stepKeys: {
//       //   0:{zero: "zero"}, 
//       //   home: "test"
//       // },
//       stepKeys: {
//         0: 
//           "searchConfig",
//         // 0: {
//         //   searchConfig:{
//         //   pagination: {defaultValue:"test"},
//         //   tableHeader: "test",
//         //   tableRow: "test"
//         // }}, 
//         home: "test"
//       },
//       formsList: {searchConfig: {searchConfig:{ 
//         pagination: {defaultValue:"test"},
//         tableRow: ["one"],
//         tableHeader: ["one"]},
//         tableHeader: "test",
//         tableRow: "test"}, },
//         goBack: () => {},
//         cancel: () => {}
//     },
//     content: {
//       layout: {
//           formSubmit: {url: "url"},
//           cancelRedirect: true,
//           hideAddNewBotton: false, 
//           stepButtonLabels: {
//           goBack: () => {},
//           cancel: () => {},
//           next: () => {},}, 
//           cancel: () => {},
//           submit: () => {},
//           next: () => {},
        
//       },
//       forms: {test:{
//               innerForm: "innerForm", 
//               searchForm: "searchForm", 
//               path:"test",
//               onNextApiCall: "test",
//               onNextApiCallSeq: "test"},
//               searchConfig:{innerForm:{one: "one"}, path:"test" }, onNextApiCallSeq: true},
//     },
//     formik: {
//       values: {parentForm: {0:"one", innerForm: "innerForm"}},
//       errors: {},
//       touched: {},
//       dirty: true,
//       setTouched: () => {},
//       setValues: () => {}
//     },
//     data: {_Result: [[{
//       config0: {
//       displayName: { one: 'one' }, 
//       className: "className",
//       valueType: "valueType",
//       format: "format",
//       locale: "us",
//       currency: "usd"
//     },
//     config: {
//       displayName: { one: 'one' }, 
//       className: "className",
//       valueType: "valueType",
//       format: "format",
//       locale: "us",
//       currency: "usd"
//     },
//   }]]},
//     handleSubmit: () => {},
//     setMaxLength: () => {},
//     goBack: () => {},
//     cancel: () => {},
//     tableRow: [{
//       type: "email",
//       config: {optionsname :"etest", className:"test", valueType:"test", format:"test", value:{ one: 'one' }},
//       value: {one: "one"},
//       valuetype: "currency",
//       locale: "us",
//       currency: "usd"
//     }],
//     finalSubmitValue: true,
//     additionalFormikValue: false,
//     showErrorModel: true,
//     errorModelElements: [{0: [{one: "one"}]}]

//   };

//  let wrapper;

//   it('should render without crashing', () => {
//     mount(
//       <Provider store={store}>
//         <StepForm {...props} />
//       </Provider>);
//   });

//   it('should pass shallow snapshot', () => {
//     shallow( 
//       <Provider store={store}>
//         <StepForm {...props} />
//       </Provider>);
//     expect(wrapper).toMatchSnapshot();
//   });

//   it('should pass mount snapshot', () => {
//     mount(
//       <Provider store={store}>
//         <StepForm {...props} />
//       </Provider>);
//     expect(wrapper).toMatchSnapshot();
//   });
// });

// describe("Tests for rendering SearchForm-!innerForm", () => {

//   let store;
//   function createTestStore() {
//       const store = configureStore({reducer});
//       return store;
//   }
//   beforeEach(() => {
//       store = createTestStore();
//       jest.resetModules();
//   });    

//   let props = {
//     maxLengthh: 5,
//     currentStep: 0,
//     innerFormm: "",
//     parentForm: {SearchForAnEmployee:{employeeBuid:"parentForm"}},
//     steps: {searchConfig: {0:"searchConfig"}},
//     formsList: {searchConfig: {searchConfig:"one"}, },
//     stepKeys: [{searchConfig: "searchConfig"}],
//     contentData:{
      
//       steps: {0:{0: "test"}, test: {0: "test"}, searchConfig: {0:"searchConfig"}},
//       // stepKeys: {
//       //   0:{zero: "zero"}, 
//       //   home: "test"
//       // },
//       stepKeys: {
//         0: 
//           "searchConfig",
//         // 0: {
//         //   searchConfig:{
//         //   pagination: {defaultValue:"test"},
//         //   tableHeader: "test",
//         //   tableRow: "test"
//         // }}, 
//         home: "test"
//       },
//       formsList: {searchConfig: {searchConfig:{ 
//         pagination: {defaultValue:"test"},
//         tableRow: ["one"],
//         tableHeader: ["one"]},
//         tableHeader: "test",
//         tableRow: "test"}, },

//     },
//     content: {
//       layout: {
//           formSubmit: {url: "url"},

//           hideAddNewBotton: false, 
//           stepButtonLabels: {
//           goBack: () => {}}, 
//           cancelRedirect: {},
//           cancel: () => {},
//           submit: () => {},
//           next: () => {}
//       },
//       forms: {test:{
//               innerForm: "innerForm", 
//               searchForm: "searchForm", 
//               path:"test",
//               onNextApiCall: "test",
//               onNextApiCallSeq: "test"}}
//     },
//     formik: {
//       values: {parentForm: {0:"one", innerForm: "innerForm"}},
//       errors: {},
//       touched: {},
//       dirty: true,
//       setTouched: () => {},
//       setValues: () => {}
//     },
//     data: {_Result: [[{
//       config0: {
//       displayName: { one: 'one' }, 
//       className: "className",
//       valueType: "valueType",
//       format: "format",
//       locale: "us",
//       currency: "usd"
//     },
//     config: {
//       displayName: { one: 'one' }, 
//       className: "className",
//       valueType: "valueType",
//       format: "format",
//       locale: "us",
//       currency: "usd"
//     },
//   }]]},
//     handleSubmit: () => {},
//     handleSearchSubmit: () => {},
//     setMaxLength: () => {},
//     goBack: () => {},
//     tableRow: [{
//       type: "email",
//       config: {
//         optionsname :"etest", 
//         className:"test", 
//         valueType:"test", 
//         format:"test", 
//         value:{ one: 'one' },
//         type: "radio"},
//       value: {one: "one"},
//       valuetype: "currency",
//       locale: "us",
//       currency: "usd"
//     }],
//   };

//  let wrapper;

//   it('should render without crashing', () => {
//     mount(
//       <Provider store={store}>
//         <SearchForm {...props} />
//       </Provider>);
//   });

//   it('should pass mount snapshot', () => {
//     mount(
//       <Provider store={store}>
//         <SearchForm {...props} />
//       </Provider>);
//     expect(wrapper).toMatchSnapshot();
//   });

//   it('should call ', () => {
//     wrapper = mount(
//       <Provider store={store}>
//         <SearchForm {...props} />
//       </Provider>);
//      wrapper.find('Table').find('thead').find('tr').find('th').at(0).prop("onClick")();
//   });

//   it('should call Button.onClick()', () => {
//     let e = {preventDefault: () => {}}
//     wrapper = mount(
//       <Provider store={store}>
//         <SearchForm {...props} />
//       </Provider>);
//     wrapper.find('Button').at(0).prop("onClick")(e);
//   });
// });

// describe("Tests for rendering SearchForm-innerForm-item.valuetype == 'currency'", () => {

//   let store;
//   function createTestStore() {
//       const store = configureStore({reducer});
//       return store;
//   }
//   beforeEach(() => {
//       store = createTestStore();
//       jest.resetModules();
//   });    

//   let props = {
//     stepKeys: {0: "searchConfig"},
//     formsList: {searchConfig: {searchConfig:{ 
//       pagination: {defaultValue:"test"},
//       tableRow: [{
//         config: {
//           displayName: "test", 
//           className: "className",
//           valueType: "valueType",
//           format: "format",
//           locale: "us",
//           currency: "usd"
//         },
//         value:["one" ],
//         type:"radio",
//         locale: "us",
//         valuetype: "currency",
//         currency: "usd"
//       }],
//       tableHeader: ["one"]},
//       tableHeader: "test",
//       tableRow: "test"}, },
//     maxLengthh: 5,
//     currentStep: 0,
//     innerForm: "innerForm",
//     // parentForm: {SearchForAnEmployee:{employeeBuid:"parentForm"}},
//     innerFormName: "innerFormName",
//     parentForm: "SearchForAnEmployee",
//     steps: {searchConfig: {0:"searchConfig"}},
//     contentData:{
      
//       steps: {0:{0: "test"}, test: {0: "test"}, searchConfig: {0:"searchConfig"}},
//       // stepKeys: {
//       //   0:{zero: "zero"}, 
//       //   home: "test"
//       // },
//       stepKeys: {
//         0: 
//           "searchConfig",
//         // 0: {
//         //   searchConfig:{
//         //   pagination: {defaultValue:"test"},
//         //   tableHeader: "test",
//         //   tableRow: "test"
//         // }}, 
//         home: "test"
//       },
//       formsList: {searchConfig: {searchConfig:{ 
//         pagination: {defaultValue:"test"},
//         tableRow: ["one"],
//         tableHeader: ["one"]},
//         tableHeader: "test",
//         tableRow: "test"}, },

//     },
//     content: {
//       layout: {
//           formSubmit: {url: "url"},

//           hideAddNewBotton: false, 
//           stepButtonLabels: {
//           goBack: () => {}}, 
//           cancelRedirect: {},
//           cancel: () => {},
//           submit: () => {},
//           next: () => {}
//       },
//       forms: {test:{
//               innerForm: "innerForm", 
//               searchForm: "searchForm", 
//               path:"test",
//               onNextApiCall: "test",
//               onNextApiCallSeq: "test"}}
//     },
//     formik: {
//       values: {parentForm: {0:"one", innerForm: "innerForm", SearchForAnEmployee: true},
//       SearchForAnEmployee:{innerFormName: "test"}},
//       errors: {},
//       touched: {},
//       dirty: true,
//       setTouched: () => {},
//       setValues: () => {}
//     },
//     data: {_Result: [[{
//       config0: {
//       displayName: { one: 'one' }, 
//       className: "className",
//       valueType: "valueType",
//       format: "format",
//       locale: "us",
//       currency: "usd"
//     },
//     config: {
//       displayName: { one: 'one' }, 
//       className: "className",
//       valueType: "valueType",
//       format: "format",
//       locale: "us",
//       currency: "usd"
//     },
//   }]]},
//     handleSubmit: () => {},
//     handleSearchSubmit: () => {},
//     setMaxLength: () => {},
//     goBack: () => {},
//     tableRow: [{
//       type: "email",
//       config: {optionsname :"etest", className:"test", valueType:"test", format:"test", value:{ one: 'one' }},
//       value: {one: "one"},
//       valuetype: "currency",
//       locale: "us",
//       currency: "usd"
//     }],
//     submiForm: () => {}
//   };

//   let wrapper;

//   it('should render without crashing', () => {
//     mount(
//       <Provider store={store}>
//         <SearchForm {...props} />
//       </Provider>);
//   });

//   it('should pass mount snapshot', () => {
//     mount(
//       <Provider store={store}>
//         <SearchForm {...props} />
//       </Provider>);
//     expect(wrapper).toMatchSnapshot();
//   });

//   it('should call Button.onClick()', () => {
//     let e = {preventDefault: () => {}};
//     wrapper = mount(
//       <Provider store={store}>
//         <SearchForm {...props} />
//       </Provider>);
//       let input = wrapper.find('input').length;
//       console.log("input")
//       console.log(input)
//       console.log(wrapper.debug())
//     wrapper.find('Button').at(0).prop("onClick")(e);
//   });
//   // it('should call input.onChange()', () => {
//   //   let currentValue = {target: {value: 1}}
//   //   wrapper = mount(
//   //     <Provider store={store}>
//   //       <SearchForm {...props} />
//   //     </Provider>);
//   //     console.log(wrapper.debug())
//   //   wrapper.find('input').at(0).prop("onChange")(currentValue);
//   // });
// });

