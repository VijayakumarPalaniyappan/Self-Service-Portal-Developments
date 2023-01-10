/** Fire all events on same time. Nedd to check with Govendhan */
import React from 'react';
import { configure, mount, shallow } from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import ThemeDropdown from './index';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import rootReducer from '../../../Store/Slices/reducer';
import { fireEvent,  render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

configure({ adapter: new Adapter() });
const mockHistoryPush = jest.fn();

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useHistory: () => ({
    push: mockHistoryPush,
  }),
}));
  describe("Tests for ThemeDropdown", () => {
    let store;
    let wrapper;
    beforeEach(() => {
      store = configureStore({
        reducer: rootReducer,
      });
    });

    it('should ThemeDropdown render without crashing', () => {
      wrapper = mount (
        <Provider store={store}>
          <ThemeDropdown />
        </Provider>)
    });
   
    it('should ThemeDropdown pass snapshot test', () => {
      wrapper = shallow(  
        <Provider store={store}>
          <ThemeDropdown />
        </Provider>);
      expect(wrapper).toMatchSnapshot();
    });
    it('dropDownType === image', () => {
      let props = require ('./test.helper.image.json');
      wrapper = mount(  
        <Provider store={store}>
          <ThemeDropdown {...props}/>
        </Provider>);
      expect(props.dropDownType).toBe('image');
    });
});

describe("Tests for ThemeDropdown- fontAwesome", () => {
  let store;
  let wrapper;
  beforeEach(() => {
    store = configureStore({
      reducer: rootReducer,
    });
  });
  let props = require ('./test.helper.fontAwesome.json');

  it('should ThemeDropdown render without crashing', () => {
    wrapper = mount (
      <Provider store={store}>
        <ThemeDropdown {...props} />
      </Provider>)
  });
  it('dropDownType === fontAwesome', () => {
   
    shallow(  
      <Provider store={store}>
        <ThemeDropdown {...props}/>
      </Provider>
    );
    expect(props.dropDownType).toBe('fontAwesome');
  });
  it('optionType" : theme', () => {
    let props = require ('./test.helper.image.json');

    shallow(  
      <Provider store={store}>
        <ThemeDropdown {...props}/>
      </Provider>)
    ;
  });
})


describe('Router call', () => {
  let props = {
    "id" : "cancel",
    "name" : "cancel",
    "buttonGroup": false,
    "className": "",
    "children" : "Cancel",
    "loading": false,
    "disabled": false,
    "content": "cancel",
    "mulitpleIndex" : true,
    "result": "test",
    "dropDownType": "fontAwesome",
    "element" : {
      "callback" : {"valueFrom" : "test"}
    },
    "conditionalRender" : {"valueFrom" : "test", "hide" : false},
    "options": [
      { "value": "us", "text": "United States" },
      { "value": "ca", "text": "Canada" },
      { "value": "mx", "text": "Mexico" }
    ],
    onClick: jest.fn(),
    handleThemeChange : jest.fn()
  }
  let store;
  beforeEach(() => {
    store = configureStore({
      reducer: rootReducer,
    });
  });
  it('Click handler', () => {
    const { getAllByRole } = render(
      <MemoryRouter>
        <Provider store={store}>
          <ThemeDropdown {...props} onClick = {props.onClick()}/>
        </Provider>   
      </MemoryRouter>);
    
    let btn = getAllByRole('button');
    fireEvent.click(btn[0]);
    expect(mockHistoryPush).toHaveBeenCalled();
  });
});
describe('Router handleThemeChange()', () => {
  let props = {
    "id" : "cancel",
    "name" : "cancel",
    "buttonGroup": false,
    "className": "",
    "children" : "Cancel",
    "loading": false,
    "disabled": false,
    "content": "cancel",
    "mulitpleIndex" : true,
    "result": "test",
    "dropDownType": "theme",
    "element" : {
      "callback" : {"valueFrom" : "test"}
    },
    "conditionalRender" : {"valueFrom" : "test", "hide" : false},
    "optionType" : "theme",
    "options": [
      { "value": "us", "text": "United States" },
      { "value": "ca", "text": "Canada" },
      { "value": "mx", "text": "Mexico" }
    ],
    handleThemeChange : jest.fn()
  }
  let store;
  let wrapper;
  beforeEach(() => {
    store = configureStore({
      reducer: rootReducer,
    });
  });
  it('Click handler', () => {
    wrapper = mount(
        <Provider store={store}>
          <ThemeDropdown {...props} onClick = {props.handleThemeChange()}/>
        </Provider>   
     );
    let btn = wrapper.find('button');
    let event = {target : {value : "test"}}
    btn.at(0).simulate('click', event);
  });
});
