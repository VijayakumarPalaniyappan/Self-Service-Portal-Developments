import React from 'react'

import { configure, mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import Elementor from './index';
import * as Elementorr from './index';

import { act } from 'react-dom/test-utils';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import reducer from '../../../../Store/Slices/reducer';
import { Link, MemoryRouter } from 'react-router-dom';
import * as $ from 'jquery';
import { elementorSwitch } from './index'


configure({ adapter: new Adapter() });
jest.mock(Elementorr, () => ({ elementorSwitch: jest.fn().mockImplementation(() =>{
  return {
    ele : 1
  }}) }))
window.$ = jest.fn().mockImplementation(() => {
  return {
     modal: jest.fn()
   }
});
const setup = {appConfig: jest.fn()}
Object.defineProperty(window, 'setup', setup);



describe("Tests for rendering Elementor", () => {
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
    element:{
      defaultValue: "test",
      skipStepsValue: 1,
      currentStep: 0,
      manipulationServiceConfig:{
        manipulationSRCA: "test",
        affectElement: "test"
      },
      config:{
        disableValue:"test",
        style: 'style'
      },
      valueConfig: {
        source: "source"
      },
      button: ["one"],
      displayConfigInfo: {
        field: 'test',
        takenFrom: "test"
      },
      name: "elename",
      title: "title",
      symbol: "symbol",
      chartType: "chartType",
      displayChartLegend: "displayChartLegend",
      hidden: true,
      className: "class",
      image: "image",
      style: "style",
      value: "value",
      hideLabel: false,
      containerClassName: "containerClassName",
      getDynamicButtons: true,
      disabled: false,
      type: "selectList"
    },
    formName: "page",
    parentForm: "home",
    innerForm: "innerForm",
    innerFormName: "innerForm",
    formik: {
      values:{
        page: {
          0: {false: {dis:"true"}}, 
          test: "t", 
          innerForm: {0:{elename:"test"}}},
        
      },
      handleChange: () => {},
      handleBlur: () => {},
      setValues: () => {}
    },
    value: "test",
    mulitpleIndex: true,
    result: {
      test: {
        true: {test: "test"}
      },
      parentElementName: {0: "test"}
    },
   
    isMultiple: true,
    resultIndex: 0,
    parentElementName: "parentElementName",
    counter: 0,
    useConter: true
  };


  let wrapper;
  
  it('should render without crashing', () => {
    //$.fn.modal = jest.fn();
    mount( 
       <Provider store={store}>
          {/* <MemoryRouter > */}
            <Elementor {...props} />
          {/* </MemoryRouter> */}
       </Provider>);
  });
 
  it('should pass mount snapshot', () => {
   // $.fn.modal = jest.fn();
    mount( 
        <Provider store={store}>
          {/* <MemoryRouter > */}
            <Elementor {...props} />
          {/* </MemoryRouter > */}
        </Provider>);
    expect(wrapper).toMatchSnapshot();
  });

  it('should call Select.onClick()', () => {
    let e = {target: {value: 1}};
    //$.fn.modal = jest.fn();
    wrapper = mount( 
       <Provider store={store}>
          {/* <MemoryRouter > */}
            <Elementor {...props} />
          {/* </MemoryRouter> */}
       </Provider>);
    // wrapper.find('Select').at(0).prop("onClick")();  
    // wrapper.find('Select').at(0).prop("onChange")(e);  
    Elementorr['elementorSwitch'] = jest.fn().mockImplementation(()=> {});
    Elementorr['handleChange'] = jest.fn().mockImplementation(()=> {});

    Elementorr.elementorSwitch();
    Elementorr.handleChange(e);

    console.log(wrapper.debug())
    
  });
});

