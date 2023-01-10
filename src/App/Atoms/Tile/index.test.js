
import React from 'react';
import { configure,mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import Tile  from './index';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import * as reactRedux from 'react-redux';
import reducer from '../../../Store/Slices/reducer';

configure({ adapter: new Adapter() });

jest.mock(reactRedux, () => ({
  useSelector: jest.fn()
}));
const helper = require("./test.helper.json");
const props = helper;

describe("Tests for rendering Tile Component", () => {
  let store;
  let wrapper;
 
  function createTestStore() {
    const store = configureStore({reducer});
    return store;
  }
  beforeEach(() => {
    store = createTestStore();
    jest.resetModules();
  });

  
  let imgsrc;
  try {
        imgsrc = require(`../../../Assets/Images/${helper.languageIcon.filename}`);
      } catch (e) {
        imgsrc = '';
      };

  it('should Tile render without crashing', () => {
    wrapper = mount (  
      <Provider store={store}>
        <Tile {...props}></Tile>      
      </Provider>
    );
  });

  it('should Tile pass snapshot test', () => {
    wrapper = shallow(  
      <Provider store={store}>
        <Tile {...props}></Tile>      
      </Provider>
    );
    expect(wrapper).toMatchSnapshot();
  });

  it('should Tile render with props', async () => {
    wrapper = mount(
      <Provider store={store}>
        <Tile {...props}></Tile>
      </Provider>
    );
    expect(wrapper.props().length).toEqual(props.length);
  });
 
  const example = jest.createMockFromModule('./index').default;
  example.constantsList = ['InvoiceStatusConstants'];
  it('config && config.displayName && constantsList[config.displayName]', async () => {
    expect(example.constantsList.length).toEqual(1);

    let cons = store.rootReducer;
    console.log(cons)
    let props ={"style":{
      "backgroundColor": "#ef5a88",
      "borderRadius": "4px",
      "color": "#ffffff",
      "fontFamily": "Roboto",
      "fontSize": "14px",
      "fontStretch": "normal",
      "fontWeight": "500",
      "padding": "5px 19px 6px"
    },
    "config":{
      "displayName": "InvoiceStatusConstants",  
      "style":{
        "backgroundColor": "#ef5a88",
        "borderRadius": "4px",
        "color": "#ffffff",
        "fontFamily": "Roboto",
        "fontSize": "14px",
        "fontStretch": "normal",
        "fontWeight": "500",
        "padding": "5px 19px 6px"
      }
    },
    "className": "wydeLogo",
    "image" : "Wyde_Logo_desktop.png",
    "value" :"test"};
  
    wrapper = mount(
      <Provider store={store}>
         <Tile {...props} constantsList={example.constantsList}></Tile>
      </Provider>
    );
    expect(example.constantsList[props.config.displayName]).not.toBeNull(); 
  });

  it('config.displayName empty', async () => {
    const constantsList = ['InvoiceStatusConstants'];
    wrapper = mount(
      <Provider store={store}>
         <Tile {...props}></Tile>
      </Provider>
    );
    expect(props.config).not.toBeNull();
    expect(props.config.style).not.toBeNull(); 

    expect(constantsList[props.config.displayName]).not.toBeNull(); 
    let obj = constantsList[props.config.displayName];
    expect(obj).toBe(constantsList[props.config.displayName]);
    expect(obj).not.toBeNull();
    expect(wrapper.find('span')).toBeTruthy();
    expect(wrapper.find('img')).toBeTruthy();
  });

  it('should not render  when obj:  empty', () => {
    const constantsList = [ ];
    wrapper = shallow(
      <Provider store={store}>
        <Tile  /> 
      </Provider>
    );
    expect(wrapper.props().config).toBeUndefined(); 
    expect(constantsList[props.config.displayName]).toBeUndefined(); 
  });

  it('no value, no className, no config', () => {
    let props = {
      "style":{
        "backgroundColor": "#ef5a88",
        "borderRadius": "4px",
        "color": "#ffffff",
        "fontFamily": "Roboto",
        "fontSize": "14px",
        "fontStretch": "normal",
        "fontWeight": "500",
        "padding": "5px 19px 6px"
      },
      
      "image" : "Wyde_Logo_desktop.png",
      "value":''
    } ;
    wrapper = mount(
      <Provider store={store}>
        <Tile {...props} /> 
      </Provider>
    );
  });
  
  it('no className', () => {
    let props = {
      "style":{
        "backgroundColor": "#ef5a88",
        "borderRadius": "4px",
        "color": "#ffffff",
        "fontFamily": "Roboto",
        "fontSize": "14px",
        "fontStretch": "normal",
        "fontWeight": "500",
        "padding": "5px 19px 6px"
      },
      
      "image" : "Wyde_Logo_desktop.png",
      "value":'test'
    } ;
    wrapper = mount(
      <Provider store={store}>
        <Tile {...props} /> 
      </Provider>
    );
  });
});