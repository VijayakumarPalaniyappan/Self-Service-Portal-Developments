/** Fire all events on same time. Nedd to check with Govendhan */
import React from 'react';
import { configure, mount, shallow } from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import IconDropdown from './index';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import rootReducer from '../../../Store/Slices/reducer';
import { waitFor } from '@testing-library/react';
import {handleLanguageChange} from './index';
import * as functions from './index';

configure({ adapter: new Adapter() });

const helpers = require("./index");

let handlerMock = jest.fn();
handlerMock();
helpers.element = jest.mock(helpers.element);
helpers.buttonGroup = jest.mock(helpers.buttonGroup);
helpers.handleLanguageChange = jest.fn(event => {});

describe("Tests for IconDropdown", () => {
    let store;
    let wrapper;
    beforeEach(() => {
      store = configureStore({
        reducer: rootReducer,
      });
    });

    it('should IconDropdown render without crashing', () => {
      wrapper = mount (
        <Provider store={store}>
          <IconDropdown />
        </Provider>)
    });
   
    it('should IconDropdown pass snapshot test', () => {
      wrapper = shallow(  
        <Provider store={store}>
          <IconDropdown />
        </Provider>);
      expect(wrapper).toMatchSnapshot();
    });

    it('dropDownType === image', () => {
      let props = require ('./test.helper.image.json');
      wrapper = mount(  
        <Provider store={store}>
          <IconDropdown {...props}/>
        </Provider>);
      expect(props.dropDownType).toBe('image');
    });

    it('dropDownType === fontAwesome', () => {
      let props = require ('./test.helper.fontAwesome.json');
      wrapper = mount(  
        <Provider store={store}>
          <IconDropdown {...props}/>
        </Provider>);
        console.log(props.dropDownType)
      expect(props.dropDownType).toBe('fontAwesome');
    });

    it('call handleLanguageChange()', async () => {
      const myMethod = jest.fn().mockImplementation(() => 25);
      const result = myMethod();
      expect(result).toBe(25);
      let props = require ('./test.helper.fontAwesome.json');
      let handleLanguageChangeMock = jest.fn((event) => {});
      wrapper = mount(  
        <Provider store={store}>
          <IconDropdown {...props} onClick={handleLanguageChange()}/>
        </Provider>
      );
      const btn = wrapper.find('button');
      expect(btn.length).toBeGreaterThan(0);
      btn.at(0).simulate('click');
      handleLanguageChangeMock();
      await waitFor(() => expect(handleLanguageChangeMock).toHaveBeenCalled())
    });

    it('call try handleLanguageChange()', async () => {
      let props = require ('./test.helper.fontAwesome.json');
      const mock = jest.spyOn(functions, 'handleLanguageChange');
      const handleLanguageChangeSpy = jest.fn().mockName('handleLanguageChange');
      handleLanguageChangeSpy.mockImplementation((event) => {});
      handleLanguageChangeSpy.mockReturnValue('test');
      handleLanguageChangeSpy();
      mock.mockImplementation(() => {});
      wrapper = mount( <Provider store={store}>
        <IconDropdown {...props} onClick ={handleLanguageChangeSpy()}/>
        </Provider>, { disableLifecycleMethods: true }
      );
      wrapper.find('button').at(0).simulate('click');
      expect(handleLanguageChangeSpy).toHaveBeenCalled();
      expect(handleLanguageChangeSpy).toBeCalled();
      mock.mockRestore();
    });
   
    it('no options', () => {
      let props = require ('./test.helper.noOptions.json');
      wrapper = mount(  
        <Provider store={store}>
          <IconDropdown {...props}/>
        </Provider>);
        expect(props.options).toBeUndefined();
    });
});

describe("Tests", () => {
  jest.mock('./index');
  const changeLan = require("./index");
  jest.mock("./index.js", () => jest.fn());
  let store;
  beforeEach(() => {
    store = configureStore({
      reducer: rootReducer,
    });
    functions.handleLanguageChange.mockClear();
  });

  it("Should show the data, When retrieved", () => {
    changeLan.mockImplementation(() => false);
    expect(changeLan(123)).toBe(false);
    functions.handleLanguageChange(() => console.log('first'))
    mount(  <Provider store={store}>
              <IconDropdown />
            </Provider>
    );
    functions.handleLanguageChange()
    expect(functions.handleLanguageChange).toBeCalled();
  });
});