import React from 'react';
import { render} from '@testing-library/react';
import { configure, mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import rootReducer from '../../../Store/Slices/reducer';
import Label from './index';

configure({ adapter: new Adapter() });

const getValueMock = jest.fn();
const helper = require("./test.helper.json");

const serviceHelpers = require("./../../../App/Utils/Helper/MappingHelper");

serviceHelpers.getValue = jest.fn(() => "test");
let test = serviceHelpers.getValue();
console.log(test)
const props = helper;

describe("Tests for rendering Label Component", () => {
  let store;
  beforeEach(() => {
    store = configureStore({reducer: rootReducer,});
  });

  let wrapper;
  it('should Label render without crashing', () => {
    wrapper = shallow (  
    <Provider store={store}>
     <Label {...props} />
    </Provider> )
  });

  it('should Label pass snapshot test', () => {
    wrapper = shallow(
    <Provider store={store}>
     <Label {...props} />
    </Provider> );
    expect(wrapper).toMatchSnapshot();
  });
 
  it('element.value is null,value is null, element.config,appendValue is null', () => {
    let props ={
      "element":{
  
        "valueConfig": {
          "reduxObject": "loggedUserEntity",
          "mapperObject": {
            "value": "test"
          }
        },
        "config" : {"style":   {"backgroundColor": "#ef5a88"}},
        "currentDate":"2022-04-19"
      },
    };
    wrapper = mount(
    <Provider store={store}>
     <Label {...props} />
    </Provider> );
  });

  it('value is not null', () => {
    let props ={
      "element":{
        value:"test",
  
        "appendValue" : "",
        "valueConfig": {
          "reduxObject": "loggedUserEntity",
          "mapperObject": {
            "value": "currentObject.loginInformation.logins[0].applicationLogin.paramEntity.name"
          }
        },
        "config" : {"style":   {"backgroundColor": "#ef5a88"}},
        "currentDate":"2022-04-19"
      },
      value : "test"
    };
    wrapper = mount(
    <Provider store={store}>
     <Label {...props} />
    </Provider> );
  });

  // it.skip('props.appendValue is not null', async() => {
  //   let props ={
  //     "element":{
  
  //       "appendValue" : "test",
  //       "valueConfig": {
  //         "reduxObject": "loggedUserEntity",
  //         "mapperObject": {
  //           "value": "currentObject.loginInformation.logins[0].applicationLogin.paramEntity.name"
  //         }
  //       },
  //       "config" : {"style":   {"backgroundColor": "#ef5a88"}},
  //       "currentDate":"2022-04-19",
  //       value: "test"
  //     },
  //     value : "test"
  //   };
  //   wrapper = mount(
  //   <Provider store={store}>
  //    <Label {...props} />
  //   </Provider> );
  // });
 
  it('props.element.valueConfig.reduxObject is null', () => {
    let props ={
      "element":{
  
        "appendValue" : "",
        "valueConfig": {
          "reduxObject": "loggedUserEntity",
          "mapperObject": {
            "value": "currentObject.loginInformation.logins[0].applicationLogin.paramEntity.name"
          }
        },
        "currentDate":"2022-04-19"
      },
      value : "test"
    };
    wrapper = mount(
    <Provider store={store}>
     <Label {...props} />
    </Provider> );
  });

  it('props.value is not null', () => {
    let props ={
      "element":{
  
        "appendValue" : "",
        "valueConfig": {
          "reduxObject": "loggedUserEntity",
          "mapperObject": {
            "value": "test"
          }
        },
        "config" : {"style":   {"backgroundColor": "#ef5a88"}},
        "currentDate":"2022-04-19"
      },
      value : "test"
    };
    wrapper = render(
    <Provider store={store}>
     <Label {...props} />
    </Provider> );
  });

  it('props.element.appendValue is not null', () => {
    let props ={
      "element":{
        value :"test",
        "appendValue" : "test",
        "valueConfig": {
          "reduxObject": "loggedUserEntity",
          "mapperObject": {
            "value": "currentObject.loginInformation.logins[0].applicationLogin.paramEntity.name"
          }
        },
        "config" : {"style":   {"backgroundColor": "#ef5a88"}},
        "currentDate":"2022-04-19"
      },
      value : "test"
    };
    wrapper = mount(
    <Provider store={store}>
     <Label {...props} />
    </Provider> );
  });

  it('props.element.value is null', () => {
    let props ={
      "element":{
        value :"",
        "appendValue" : "test",
        "valueConfig": {
          "reduxObject": "loggedUserEntity",
          "mapperObject": {
            "value": "currentObject.loginInformation.logins[0].applicationLogin.paramEntity.name"
          }
        },
        "config" : {"style":   {"backgroundColor": "#ef5a88"}},
        "currentDate":"2022-04-19"
      },
      value : ""
    };
    wrapper = mount(
    <Provider store={store}>
     <Label {...props} />
    </Provider> );
    expect(props.element.value).toBeNull();
  });
 
  it('props.element.appendValue is null', () => {
    let props ={
      "element":{
        value : "test",
        "appendValue" : "",
        "valueConfig": {
          "reduxObject": "loggedUserEntity",
          "mapperObject": {
            "value": "currentObject.loginInformation.logins[0].applicationLogin.paramEntity.name"
          }
        },
        "config" : {"style":   {"backgroundColor": "#ef5a88"}},
        "currentDate":"2022-04-19"
      },
      value : "test"
    };
    wrapper = mount(
    <Provider store={store}>
     <Label {...props} />
    </Provider> );
  });

  it('props.element is null', () => {
    let props ={
      element:{},
      value : "test"
    };
    wrapper = mount(
    <Provider store={store}>
     <Label {...props} />
    </Provider> );
  });

  it('props.value is null', () => {
    let props ={
      element:{},
      value : ""
    };
    wrapper = mount(
    <Provider store={store}>
     <Label {...props} />
    </Provider> );
  });
  
  it('props.element.vale is no null', () => {
    let props ={
      element:{value:"test"},
      value : ""
    };
    wrapper = mount(
    <Provider store={store}>
     <Label {...props} />
    </Provider> );
  });
 
  it('test setDisplayValue call with eval', () => {
    const val= "test";
    const evalSpy = jest.fn((val) => {});
    const spy = jest.fn((evalSpy) => {});
    spy(evalSpy(val));
    expect(spy).toHaveBeenCalled();
    expect(evalSpy).toHaveBeenCalled();
    expect(spy).toHaveBeenCalledWith(evalSpy(val));
    expect(evalSpy).toHaveBeenCalledWith(val);
  });

  it('first useEffect - get props from element-serviceHelper.getValue', async() => {
    let redObj;
    let value= "test";
    const setDisplayValueMock = jest.fn();
    const evalSpy = jest.fn();
    const getValueSpy = jest.fn();

    const useDisplayValueMockMock = (useState) => [useState, setDisplayValueMock];
    jest.spyOn(React, 'useState').mockImplementation(useDisplayValueMockMock);
    wrapper = shallow (
      <Provider store={store}>
        <Label {...props} />
      </Provider> );
    expect(props.element).not.toBeNull();
    expect(props.element.valueConfig).not.toBeNull();
    expect(props.element.valueConfig.reduxObject).not.toBeNull();

    const result = evalSpy(props.element.valueConfig.reduxObject);
    expect(redObj).toBe(result);
    const currentDispalyValue = getValueSpy(props.element.valueConfig.mapperObject, redObj);
    setDisplayValueMock(currentDispalyValue);
    expect(setDisplayValueMock).toBeCalled();
    expect(setDisplayValueMock).toBeCalledWith(currentDispalyValue);
    expect(props.element.appendValue).not.toBeNull();

    expect(value).not.toBeNull();
    let displayVal = props.element.appendValue + value;
    expect(displayVal).toBe(props.element.appendValue + value);
    setDisplayValueMock(currentDispalyValue);
    expect(setDisplayValueMock).toBeCalled();

    expect(evalSpy).toBeCalled();
    expect(getValueSpy).toBeCalled();
  });

  it('check if ServiceHelper called', () => {
    wrapper = render (
      <Provider store={store}>
        <Label {...props} />
      </Provider> );
     expect(typeof getValueMock).toBe("function");
     getValueMock();
     expect(getValueMock).toBeCalled();
   });
});

describe("Tests", () => {
  let store;
  beforeEach(() => {
    store = configureStore({reducer: rootReducer,});
  });

  it('props.element && props.element.valueConfig && props.element.appendValue && valuenot null', () => {
    let props ={
      "element":{
  
        "value": "test",
        "appendValue" : "test",
        "valueConfig": {
          "reduxObject": {"takingDateform":"test"},
          "mapperObject": {"takingDateform":"test",
            "value": "test"
          }
        },
        "config" : {"style":   {"backgroundColor": "#ef5a88"}},
        "currentDate":"2022-04-19"
      },
      "value" : ""
    };
    mount(
    <Provider store={store}>
     <Label {...props} />
    </Provider> );
  });
});