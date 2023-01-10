import React from 'react'

import { configure, mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import {FormBuilder} from './index';
import { act } from 'react-dom/test-utils';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import reducer from '../../../../Store/Slices/reducer';


configure({ adapter: new Adapter() });

describe("Tests for rendering FormBuilder", () => {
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
      name: "name",
      counter: 0,
      skipForm: "test",
      formName: "formName",
      innerForm: "test",
      innerFormName: "innertest",
      currentStep: "currentStep",
      isMultiple: true,
      changeConfig: {leftCard: {
                  mappings:[{expression: {one:"one"},element: ["label"]}],
                  element: ["label"]},
      rightCard: {mappings:[{expression: {one:"one"}}]}},
      content: {
        forms: {
          innertest:  {
            title: "title",
            titleImage: "titleImage"
          },
          test:  {
            title: "title",
            titleImage: "titleImage"
          },
          formName:  {
            title: "title",
            titleImage: "titleImage",
            showDisplayMode: true
          },
          currentStep: {onLoadApiCall: "test"}
        },
        layout: {leftCardDataPath: "test"}
      },
      multiConfig: {
        tableRow: {
          type: "expression", 
          value: {one: "one"},
          valuetype: "currency",
          locale: "us",
          currency: "usd"
        },
        maxAdds: 5,
        tableHeader: "test"
      },
      contentData:{
        formsList: {
          elements: ["one"],
          treedata: "test",
          isMultiple: true,
          multiConfig: "test",
          changeConfig: "test",
        },
        displayMode: {formName: "test"},
        skipKeys: {currentStep: {onLoadApiCall: "apicall"}},
        stepKeys: {currentStep: "currentStep"}
      },
      treeCard: {one: "one"},
      formik: {
        values: {
          formName: {
            elementname: "elementname",
            innerFormName: {elementname: "elementname"},
          },
          name: {
            elementname: "elementname",
            innerFormName: {elementname: "elementname"},
          }
        },
        errors: {
          formName: {
            elementname: "elementname",
            innerFormName: {elementname: "elementname"},
          }
        },
        touched: {
          formName: {elementname: "elementname"},
          innerFormName: {elementname: "elementname"},
        }
      },
      elements:[[{accordingDisplay: true, name: "elementname", placement: "placement", label: "label"}]],
      eee: {nameValuePairs:{name:{innertest:{0:"homepage"}}}},
      allFormData: ["one"],
      tableHeaders: ["one"]
    };


  let wrapper;
  
  it('should render without crashing', () => {
    mount( 
       <Provider store={store}>
        <FormBuilder {...props} />
       </Provider>);
  });
 
  it('should pass mount snapshot', () => {
    mount( 
        <Provider store={store}>
          <FormBuilder {...props} />
        </Provider>);
    expect(wrapper).toMatchSnapshot();
  });
});

describe("Tests for rendering FormBuilder-!props.innerForm", () => {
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
      name: "name",
      counter: 0,
      skipForm: "test",
      formName: "formName",
      innerForm: "",
      innerFormName: "innertest",
      currentStep: "currentStep",
      isMultiple: true,
      changeConfig: {leftCard: {
                  mappings:[{expression: {one:"one"},element: ["label"]}],
                  element: ["label"]},
      rightCard: {mappings:[{expression: {one:"one"}}]}},
      content: {
        forms: {
          innertest:  {
            title: "title",
            titleImage: "titleImage"
          },
          test:  {
            title: "title",
            titleImage: "titleImage"
          },
          formName:  {
            title: "title",
            titleImage: "titleImage",
            showDisplayMode: true
          },
          currentStep: {onLoadApiCall: "test"}
        },
        layout: {leftCardDataPath: "test"}
      },
      multiConfig: {
        tableRow: [{
          type: "expression",
          config: {optionsname :"etest", className:"test", valueType:"test", format:"test", value:{ one: 'one' }},
          value: {one: "one"},
          valuetype: "currency",
          locale: "us",
          currency: "usd"
        }],
        maxAdds: 5,
        tableHeader: "test"
      },
      contentData:{
        formsList: {
          elements: ["one"],
          treedata: "test",
          isMultiple: true,
          multiConfig: "test",
          changeConfig: "test",
        },
        displayMode: {formName: "test"},
        skipKeys: {currentStep: {onLoadApiCall: "apicall"}},
        stepKeys: {currentStep: "currentStep"}
      },
      treeCard: {one: "one"},
      formik: {
        values: {
          formName: {
            elementname: "elementname",
            innerFormName: {elementname: "elementname"},
          },
          name: {
            elementname: "elementname",
            innerFormName: {elementname: "elementname"},
          }
        },
        errors: {
          formName: {
            elementname: "elementname",
            innerFormName: {elementname: "elementname"},
          }
        },
        touched: {
          formName: {elementname: "elementname"},
          innerFormName: {elementname: "elementname"},
        }
      },
      elements:[[{accordingDisplay: true, name: "elementname", placement: "placement", label: "label"}]],
      eee: {nameValuePairs:{name:{innertest:{0:"homepage"}}}},
      allFormData: ["one"],
      tableHeaders: ["one"]
    };

  let wrapper;
  
  it('should render without crashing', () => {
    mount( 
       <Provider store={store}>
        <FormBuilder {...props} />
       </Provider>);
  });
  
  it('should pass mount snapshot', () => {
    mount( 
        <Provider store={store}>
          <FormBuilder {...props} />
        </Provider>);
    expect(wrapper).toMatchSnapshot();
  });

  it('should call AddMultiple.tableRowMapper()', () => {
    wrapper = mount( 
       <Provider store={store}>
        <FormBuilder {...props} />
       </Provider>);
    wrapper.find('AddMultiple').at(0).prop("tableRowMapper")();  
  });
});

describe("Tests for rendering FormBuilder-!props.innerForm,(item.type === 'email')", () => {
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
      name: "name",
      counter: 0,
      skipForm: "test",
      formName: "formName",
      innerForm: "",
      innerFormName: "innertest",
      currentStep: "currentStep",
      isMultiple: true,
      changeConfig: {leftCard: {
                  mappings:[{expression: {one:"one"},element: ["label"]}],
                  element: ["label"]},
      rightCard: {mappings:[{expression: {one:"one"}}]}},
      content: {
        forms: {
          innertest:  {
            title: "title",
            titleImage: "titleImage"
          },
          test:  {
            title: "title",
            titleImage: "titleImage"
          },
          formName:  {
            title: "title",
            titleImage: "titleImage",
            showDisplayMode: true
          },
          currentStep: {onLoadApiCall: "test"}
        },
        layout: {leftCardDataPath: "test"}
      },
      multiConfig: {
        tableRow: [{
          type: "email",
          config: {optionsname :"etest", className:"test", valueType:"test", format:"test", value:{ one: 'one' }},
          value: {one: "one"},
          valuetype: "currency",
          locale: "us",
          currency: "usd"
        }],
        maxAdds: 5,
        tableHeader: "test"
      },
      contentData:{
        formsList: {
          elements: ["one"],
          treedata: "test",
          isMultiple: true,
          multiConfig: "test",
          changeConfig: "test",
        },
        displayMode: {formName: "test"},
        skipKeys: {currentStep: {onLoadApiCall: "apicall"}},
        stepKeys: {currentStep: "currentStep"}
      },
      treeCard: {one: "one"},
      formik: {
        values: {
          formName: {
            elementname: "elementname",
            innerFormName: {elementname: "elementname"},
          },
          name: {
            elementname: "elementname",
            innerFormName: {elementname: "elementname"},
          }
        },
        errors: {
          formName: {
            elementname: "elementname",
            innerFormName: {elementname: "elementname"},
          }
        },
        touched: {
          formName: {elementname: "elementname"},
          innerFormName: {elementname: "elementname"},
        }
      },
      elements:[[{accordingDisplay: true, name: "elementname", placement: "placement", label: "label"}]],
      eee: {nameValuePairs:{name:{innertest:{0:"homepage"}}}},
      allFormData: ["one"],
      tableHeaders: ["one"]
    };

  let wrapper;
  
  it('should render without crashing', () => {
    mount( 
       <Provider store={store}>
        <FormBuilder {...props} />
       </Provider>);
  });
  
  it('should pass mount snapshot', () => {
    mount( 
        <Provider store={store}>
          <FormBuilder {...props} />
        </Provider>);
    expect(wrapper).toMatchSnapshot();
  });

  it('should call AddMultiple.tableRowMapper()', () => {
    let data = {email: "test"}
    wrapper = mount( 
       <Provider store={store}>
        <FormBuilder {...props} />
       </Provider>);
    wrapper.find('AddMultiple').at(0).prop("tableRowMapper")(data);  
  });
});

describe("Tests for rendering FormBuilder-!isMultiple", () => {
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
      name: "name",
      counter: 0,
      skipForm: "test",
      formName: "formName",
      innerForm: "",
      innerFormName: "innertest",
      currentStep: "currentStep",
      isMultiple: false,
      changeConfig: {leftCard: {
                  mappings:[{expression: {one:"one"},element: ["label"]}],
                  element: ["label"]},
      rightCard: {mappings:[{expression: {one:"one"}}]}},
      content: {
        forms: {
          innertest:  {
            title: "title",
            titleImage: "titleImage"
          },
          test:  {
            title: "title",
            titleImage: "titleImage"
          },
          formName:  {
            title: "title",
            titleImage: "titleImage",
            showDisplayMode: true
          },
          currentStep: {onLoadApiCall: "test"}
        },
        layout: {leftCardDataPath: "test"}
      },
      multiConfig: {
        tableRow: [{
          type: "email",
          config: {optionsname :"etest", className:"test", valueType:"test", format:"test", value:{ one: 'one' }},
          value: {one: "one"},
          valuetype: "currency",
          locale: "us",
          currency: "usd"
        }],
        maxAdds: 5,
        tableHeader: "test"
      },
      contentData:{
        formsList: {
          elements: ["one"],
          treedata: "test",
          isMultiple: true,
          multiConfig: "test",
          changeConfig: "test",
        },
        displayMode: {formName: {showDisplayMode : true}},
        skipKeys: {currentStep: {onLoadApiCall: "apicall"}},
        stepKeys: {currentStep: "currentStep"}
      },
      treeCard: {one: "one"},
      formik: {
        values: {
          formName: {
            elementname: "elementname",
            innerFormName: {elementname: "elementname"},
          },
          name: {
            elementname: "elementname",
            innerFormName: {elementname: "elementname"},
          }
        },
        errors: {
          formName: {
            elementname: "elementname",
            innerFormName: {elementname: "elementname"},
          }
        },
        touched: {
          formName: {elementname: "elementname"},
          innerFormName: {elementname: "elementname"},
        }
      },
      elements:[[{accordingDisplay: true, name: "elementname", placement: "placement", label: "label"}]],
      eee: {nameValuePairs:{name:{innertest:{0:"homepage"}}}},
      allFormData: ["one"],
      tableHeaders: ["one"],
   
      SetContentData: ((callback) => {
        callback({ displayMode:{formName: "test"} })
      })
    };

  let wrapper;
  
  it('should render without crashing', () => {
    mount( 
       <Provider store={store}>
        <FormBuilder {...props} />
       </Provider>);
  });
  
  it('should pass mount snapshot', () => {
    mount( 
        <Provider store={store}>
          <FormBuilder {...props} />
        </Provider>);
    expect(wrapper).toMatchSnapshot();
  });

  it('should call Icon.onClick()', () => {
    wrapper = mount( 
       <Provider store={store}>
        <FormBuilder {...props}/>
       </Provider>);
    wrapper.find('Icon').at(0).prop("onClick")(props.formName);
  });
});

describe("Tests for rendering FormBuilder-!isMultiple,!changeConfig", () => {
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
      name: "name",
      counter: 0,
      skipForm: "test",
      formName: "formName",
      innerForm: "",
      innerFormName: "innertest",
      currentStep: "currentStep",
      isMultiple: false,
      content: {
        forms: {
          innertest:  {
            title: "title",
            titleImage: "titleImage"
          },
          test:  {
            title: "title",
            titleImage: "titleImage"
          },
          formName:  {
            title: "title",
            titleImage: "titleImage",
            showDisplayMode: true
          },
          currentStep: {onLoadApiCall: "test"}
        },
        layout: {leftCardDataPath: "test"}
      },
      multiConfig: {
        tableRow: [{
          type: "email",
          config: {optionsname :"etest", className:"test", valueType:"test", format:"test", value:{ one: 'one' }},
          value: {one: "one"},
          valuetype: "currency",
          locale: "us",
          currency: "usd"
        }],
        maxAdds: 5,
        tableHeader: "test"
      },
      contentData:{
        formsList: {
          elements: ["one"],
          treedata: "test",
          isMultiple: true,
          multiConfig: "test",
          changeConfig: "test",
        },
        displayMode: {formName: {showDisplayMode : true}},
        skipKeys: {currentStep: {onLoadApiCall: "apicall"}},
        stepKeys: {currentStep: "currentStep"}
      },
      formik: {
        values: {
          formName: {
            elementname: "elementname",
            innerFormName: {elementname: "elementname"},
          },
          name: {
            elementname: "elementname",
            innerFormName: {elementname: "elementname"},
          }
        },
        errors: {
          formName: {
            elementname: "elementname",
            innerFormName: {elementname: "elementname"},
          }
        },
        touched: {
          formName: {elementname: "elementname"},
          innerFormName: {elementname: "elementname"},
        }
      },
      elements:[[{accordingDisplay: false, name: "elementname", placement: "placement", label: "label"}]],
      eee: {nameValuePairs:{name:{innertest:{0:"homepage"}}}},
      allFormData: ["one"],
      tableHeaders: ["one"],
      updateFormData: () => {}
    };

  let wrapper;
  
  it('should render without crashing', () => {
    mount( 
       <Provider store={store}>
        <FormBuilder {...props} />
       </Provider>);
  });
  
  it('should pass mount snapshot', () => {
    mount( 
        <Provider store={store}>
          <FormBuilder {...props} />
        </Provider>);
    expect(wrapper).toMatchSnapshot();
  });

  it('should call Elementor.handleChange()', () => {
    let event = {currentTarget: {value: 1, name: "test"}};
    wrapper = mount( 
       <Provider store={store}>
        <FormBuilder {...props} />
       </Provider>);
    wrapper.find('Elementor').at(0).prop("handleChange")(event);  
  });
});