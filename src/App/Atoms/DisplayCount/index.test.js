import React from 'react';
import { configure,mount} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import DisplayCount from './index';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import reducer from '../../../Store/Slices/reducer';
import { index } from 'd3';
configure({ adapter: new Adapter() });

const helpers = require("./index");

helpers.handleChange = jest.fn();
let wrapper;
describe("Tests for rendering DisplayCount Component-no Formik.values", () => {
  let props = require("./test.helper-noFormikValues.json");
  let store;
  function createTestStore() {
      const store = configureStore({reducer});
      return store;
  }
  beforeEach(() => {
      store = createTestStore();
      jest.resetModules();
  });   

  it('should DisplayCount render without crashing', () => {
    wrapper = mount (  
      <Provider store={store}>
        <DisplayCount {...props} /> 
      </Provider>
    );
  });
  
  it('!formik.values[formName][element.name]', () => {
    let tempProps = {
      formik :{
        values :{
          "test" :"anyname"
          }        
      }
    }
    wrapper = mount (  
      <Provider store={store}>
        <DisplayCount {...props} {...tempProps}/> 
      </Provider>
    );
  });
});

describe("Tests for rendering DisplayCount Component-config.displayType === 'list'", () => {
  let props = {   
    "name":"test",
    "id" : "test",
    "value": "USD",
    "label"    : "Title", 
    "defaultValue" : "cSingle",
   
    "optionKind":"apiCall",
    "optionsConfig": {
      "reduxObject":  "contracts",
      
      "mapperObject": [
        {
          "takingDateform": "contracts",
          "text": "Single",
          "value": "effectiveDate"
        }
      ],
      "validations": {
        "string": {
          "required": "This field is required"
        }
      }
    },
    "formik" : {
      "values" : {
        "test" : {
          "test" :   ["USD", "EUR"]
        },
        "maritalStatus" : ""
      },
      "formName" : "test",
      setValues : jest.fn()
      } , 
    "className": "",
    "classNameWrapper": "",
    "disabled": true,
    "required": true,
    "leftTextAddOn" : true,
    "requiredValidation": true,
    "element": {
      "value": ["USD", "EUR"],
      "config" : {
        "valueType" : "currency",
        "format" : true,
        "locale": "us",
        "currency": "usd",
        "style": "currency",
        "optionsname" : "CurrencyConstants",
        "displayType": "list"
      },
      "label": "Marital Status",
      "name": "maritalStatus",
      "optionsname": "MaritalStatusConstants",
      "placement": "col-md-2",
      "rearSector": "maritalStatus",
      "type": "sele",
      "valueConfig": {
        "reduxObject": {"takingDateform" : "MaritalStatusConstants"},
        "mapperObject": 
          {
             "takingDateform": "MaritalStatusConstants",
             "value": ["USD", "EUR"],
             "text": ["one", "two"]
          }
        ,
        "validations": {
          "string": {
            "required": "This field is required"
          }
        }
      },
     
      "optionKind":"apiCall",
     
  
    },
    "formName" : "test",
    "config" : {
      "optionsname": "CurrencyConstants",
      "displayType": "list"
    }
  }
  let store;
  function createTestStore() {
      const store = configureStore({reducer});
      return store;
  }
  beforeEach(() => {
      store = createTestStore();
      jest.resetModules();
  });     
 
  it('should DisplayCount render without crashing', () => {
    wrapper = mount (  
      <Provider store={store}>
        <DisplayCount {...props}/> 
      </Provider>
    );
  });

  it('should DisplayCount pass snapshot test', () => {
    wrapper = mount(  
      <Provider store={store}>
        <DisplayCount {...props} /> 
      </Provider>);
    expect(wrapper).toMatchSnapshot();
  });

  it('should DisplayCount call  formList()', () => {
  index.formList = jest.fn();
  index.formList();
      wrapper = mount(  
      <Provider store={store}>
        <DisplayCount {...props} /> 
      </Provider>);
    expect(index.formList).toBeCalled();
  });
});

describe("Tests for rendering DisplayCount Component-config.displayType !== 'list'", () => {
  let props = {   
    "name":"test",
    "id" : "test",
    "value": "USD",
    "label"    : "Title", 
    "defaultValue" : "cSingle",
   
    "optionKind":"apiCall",
    "optionsConfig": {
      "reduxObject":  "contracts",
      
      "mapperObject": [
        {
          "takingDateform": "contracts",
          "text": "Single",
          "value": "effectiveDate"
        }
      ],
      "validations": {
        "string": {
          "required": "This field is required"
        }
      }
    },
    "formik" : {
      "values" : {
        "test" : {
          "test" :   ["USD", "EUR"]
        },
        "maritalStatus" : ""
      },
      "formName" : "test",
      setValues : jest.fn()
      } , 
    "className": "",
    "classNameWrapper": "",
    "disabled": true,
    "required": true,
    "leftTextAddOn" : true,
    "requiredValidation": true,
    "element": {
      "value": ["USD", "EUR"],
      "config" : {
        "valueType" : "currency",
        "format" : 'DD/MM/YYYY',
        "locale": "us",
        "currency": "usd",
        "style": "currency",
        "optionsname" : "CurrencyConstants",
        "displayType": "Currency"
      },
      "label": "Marital Status",
      "name": "maritalStatus",
      "optionsname": "MaritalStatusConstants",
      "placement": "col-md-2",
      "rearSector": "maritalStatus",
      "type": "sele",
      "valueConfig": {
        "reduxObject": {"takingDateform" : "MaritalStatusConstants"},
        "mapperObject": 
          {
             "takingDateform": "MaritalStatusConstants",
             "value": ["USD", "EUR"],
             "text": ["one", "two"]
          }
        ,
        "validations": {
          "string": {
            "required": "This field is required"
          }
        }
      },
     
      "optionKind":"apiCall",
     
  
    },
    "formName" : "test",
    "config" : {
      "optionsname": "CurrencyConstants",
      "displayType": "Currency"
    }
  }
  let store;
  function createTestStore() {
      const store = configureStore({reducer});
      return store;
  }
  beforeEach(() => {
      store = createTestStore();
      jest.resetModules();
  });     
 
  it('should DisplayCount render without crashing', () => {
    wrapper = mount (  
      <Provider store={store}>
        <DisplayCount {...props}/> 
      </Provider>
    );
  });

  it('should DisplayCount pass snapshot test', () => {
    wrapper = mount(  
      <Provider store={store}>
        <DisplayCount {...props} /> 
      </Provider>);
    expect(wrapper).toMatchSnapshot();
  });

  it('should DisplayCount call  formList()', () => {
    index.formList = jest.fn();
    index.formList();
      wrapper = mount(  
      <Provider store={store}>
        <DisplayCount {...props} /> 
      </Provider>);
    expect(index.formList).toBeCalled();
  });
});

describe("Tests for rendering DisplayCount Component-element.config.valueType === 'date'", () => {
  let props = {   
    "name":"test",
    "id" : "test",
    "value": "2016-10-19",
    "label"    : "Title", 
    "defaultValue" : "cSingle",
   
    "optionKind":"apiCall",
    "optionsConfig": {
      "reduxObject":  "contracts",
      
      "mapperObject": [
        {
          "takingDateform": "contracts",
          "text": "Single",
          "value": "effectiveDate"
        }
      ],
      "validations": {
        "string": {
          "required": "This field is required"
        }
      }
    },
    "formik" : {
      "values" : {
        "test" : {
          "test" :   ["USD", "EUR"]
        },
        "maritalStatus" : ""
      },
      "formName" : "test",
      setValues : jest.fn()
      } , 
    "className": "",
    "classNameWrapper": "",
    "disabled": true,
    "required": true,
    "leftTextAddOn" : true,
    "requiredValidation": true,
    "element": {
      "value": ["USD", "EUR"],
      "config" : {
        "valueType" : "date",
        "format" : 'DD/MM/YYYY',
        "locale": "us",
        "currency": "usd",
        "style": "currency",
        "optionsname" : "CurrencyCons",
        "displayType": "Currency"
      },
      "label": "Marital Status",
      "name": "maritalStatus",
      "optionsname": "MaritalStatusConstants",
      "placement": "col-md-2",
      "rearSector": "maritalStatus",
      "type": "sele",
      "valueConfig": {
        "reduxObject": {"takingDateform" : "MaritalStatusConstants"},
        "mapperObject": 
          {
             "takingDateform": "MaritalStatusConstants",
             "value": ["USD"],
             "text": ["one", "two"]
          }
        ,
        "validations": {
          "string": {
            "required": "This field is required"
          }
        }
      },
     
      "optionKind":"apiCall",
     
  
    },
    "formName" : "test",
    "config" : {
      "optionsname": "CurrencyCons",
      "displayType": "Currency"
    }
  }
  let store;
  function createTestStore() {
      const store = configureStore({reducer});
      return store;
  }
  beforeEach(() => {
      store = createTestStore();
      jest.resetModules();
  });     
 
  it('should DisplayCount render without crashing', () => {
    wrapper = mount (  
      <Provider store={store}>
        <DisplayCount {...props}/> 
      </Provider>
    );
  });

  it('should DisplayCount pass snapshot test', () => {
    wrapper = mount(  
      <Provider store={store}>
        <DisplayCount {...props} /> 
      </Provider>);
    expect(wrapper).toMatchSnapshot();
  });

  it('should DisplayCount call  formList()', () => {
    index.formList = jest.fn();
    index.formList();
      wrapper = mount(  
      <Provider store={store}>
        <DisplayCount {...props} /> 
      </Provider>);
    expect(index.formList).toBeCalled();
  });
});

describe("Tests for rendering DisplayCount Component- date is invalid", () => {
  let props = {   
    "name":"test",
    "id" : "test",
    "value": "invalid",
    "label"    : "Title", 
    "defaultValue" : "cSingle",
   
    "optionKind":"apiCall",
    "optionsConfig": {
      "reduxObject":  "contracts",
      
      "mapperObject": [
        {
          "takingDateform": "contracts",
          "text": "Single",
          "value": "effectiveDate"
        }
      ],
      "validations": {
        "string": {
          "required": "This field is required"
        }
      }
    },
    "formik" : {
      "values" : {
        "test" : {
          "test" :   ["USD", "EUR"]
        },
        "maritalStatus" : ""
      },
      "formName" : "test",
      setValues : jest.fn()
      } , 
    "className": "",
    "classNameWrapper": "",
    "disabled": true,
    "required": true,
    "leftTextAddOn" : true,
    "requiredValidation": true,
    "element": {
      "value": ["USD", "EUR"],
      "config" : {
        "valueType" : "date",
        "format" : 'DD/MM/YYYY',
        "locale": "us",
        "currency": "usd",
        "style": "currency",
        "optionsname" : "CurrencyCons",
        "displayType": "Currency"
      },
      "label": "Marital Status",
      "name": "maritalStatus",
      "optionsname": "MaritalStatusConstants",
      "placement": "col-md-2",
      "rearSector": "maritalStatus",
      "type": "sele",
      "valueConfig": {
        "reduxObject": {"takingDateform" : "MaritalStatusConstants"},
        "mapperObject": 
          {
             "takingDateform": "MaritalStatusConstants",
             "value": ["USD"],
             "text": ["one", "two"]
          }
        ,
        "validations": {
          "string": {
            "required": "This field is required"
          }
        }
      },
     
      "optionKind":"apiCall",
     
  
    },
    "formName" : "test",
    "config" : {
      "optionsname": "CurrencyCons",
      "displayType": "Currency"
    }
  }
  let store;
  function createTestStore() {
      const store = configureStore({reducer});
      return store;
    }
    beforeEach(() => {
      store = createTestStore();
      jest.resetModules();
    });     
 
  it('should DisplayCount render without crashing', () => {
    wrapper = mount (  
      <Provider store={store}>
        <DisplayCount {...props}/> 
      </Provider>
    );
  });

  it('should DisplayCount pass snapshot test', () => {
    wrapper = mount(  
      <Provider store={store}>
        <DisplayCount {...props} /> 
      </Provider>);
    expect(wrapper).toMatchSnapshot();
  });
  
  it('should DisplayCount call  formList()', () => {
    index.formList = jest.fn();
    index.formList();
      wrapper = mount(  
      <Provider store={store}>
        <DisplayCount {...props} /> 
      </Provider>);
    expect(index.formList).toBeCalled();
  });
});
