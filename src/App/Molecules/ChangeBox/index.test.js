import React from 'react'

import {  fireEvent, render, screen, waitFor } from '@testing-library/react';
import { configure, shallow, mount} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import ChangeBox from './index';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import rootReducer from '../../../Store/Slices/reducer';
import ServiceHelper from '../../../App/Utils/Helper/MappingHelper';
import * as reactRedux from 'react-redux';
import reducer from '../../../Store/Slices/reducer';
configure({ adapter: new Adapter() });

describe("Tests for rendering ChangeBox Component", () => {

    let props = {
        content:{
            layout:{
                leftCardDataPath: {layoutleftPath: "layoutleftPath"},
                rightCardDataPath: {layoutrightPath: "layoutleftPath"}
            }
        },
        formik:{
            values:{
                layoutrightPath: "rightPath",
                layoutleftPath: "leftPath",
                leftElementForm:{leftElementName: "test"}
            },
            errors:{
                home: {leftElement: "test"}
            },
            touched:{
                home: {leftElement: "test"}
            }
            
        },
        formName: "home",
        changeConfig:{
            leftCard:{
                changeType:"left",
                mappings:[{value: "test", expression:"test", mapElement:"leftElementName" , name:"leftElement"}],
                element:["labelTest",{labelTest:"labelTest", name:"leftElement"}]
            },
            rightCard:{
                changeType:"right",
                mappings:[{value: "test", expression:"test", mapElement:"rightElement"}],
                element:[{labelTest:"labelTest", name:"rightElement"}]
            }
        },
        // elements:[{label:["labelTest", "two"]},"two"]
        elements:[[{label:"labelTest"},{name:"leftElementName"},{getValuesFrom:"leftElementForm" }]]

    }
    let store;
    let wrapper;
   
    function createTestStore() {
      const store = configureStore({reducer});
      return store;
    }
    beforeEach(() => {
      store = createTestStore();
    });
  
    it('should render without crashing', () => {
        mount( 
        <Provider store={store}>
            <ChangeBox {...props}/>
        </Provider>
        );
    });
    
    it('should pass shallow snapshot test', () => {
        const wrapper = shallow(
          <Provider store={store}>
              <ChangeBox  {...props} />
            </Provider>
        );
        expect(wrapper).toMatchSnapshot();
    });
    it('should pass render snapshot test', () => {
        const wrapper = mount(
          <Provider store={store}>
              <ChangeBox  {...props} />
            </Provider>
        );
        expect(wrapper).toMatchSnapshot();
    });
   
});

describe("Tests for rendering ChangeBox Component- map rightObject", () => {

    let props = {
        content:{
            layout:{
                leftCardDataPath: {layoutleftPath: "layoutleftPath"},
                rightCardDataPath: {layoutrightPath: "layoutleftPath"}
            }
        },
        formik:{
            values:{
                layoutrightPath: "rightPath",
                layoutleftPath: "leftPath",
                rightElementForm:{rightElementName: "test"}
            },
            errors:{
                home: {leftElement: "test"}
            },
            touched:{
                home: {leftElement: "test"}
            }
            
        },
        formName: "home",
        changeConfig:{
            leftCard:{
                changeType:"left",
                mappings:[{value: "test", expression:"test", mapElement:"leftElement" , name:"leftElement"}],
                element:[{labelTest:"labelTest", name:"leftElement"}]
            },
            rightCard:{
                changeType:"right",
                mappings:[{value: "test", expression:"test", mapElement:"rightElementName" , name:"rightElement"}],
                element:["labelTest", {labelTest:"labelTest", name:"rightElement"}]
            }
        },
        // elements:[{label:["labelTest", "two"]},"two"]
        elements:[[{label:"labelTest"},{name:"rightElementName"},{getValuesFrom:"rightElementForm" }]]

    }
    let store;
    let wrapper;
   
    function createTestStore() {
      const store = configureStore({reducer});
      return store;
    }
    beforeEach(() => {
      store = createTestStore();
    });
  
    it('should render without crashing', () => {
        mount( 
        <Provider store={store}>
            <ChangeBox {...props}/>
        </Provider>
        );
    });
    
    it('should pass shallow snapshot test', () => {
        const wrapper = shallow(
          <Provider store={store}>
              <ChangeBox  {...props} />
            </Provider>
        );
        expect(wrapper).toMatchSnapshot();
    });
    it('should pass render snapshot test', () => {
        const wrapper = mount(
          <Provider store={store}>
              <ChangeBox  {...props} />
            </Provider>
        );
        expect(wrapper).toMatchSnapshot();
    });
   
});

describe("Tests for rendering ChangeBox Component- no righ/left obj", () => {

    let props = {
        content:{
            layout:{
                leftCardDataPath: {layoutleftPath: "layoutleftPath"},
                rightCardDataPath: {layoutrightPath: "layoutleftPath"}
            }
        },
        formik:{
            values:{
                layoutrightPath: "rightPath",
                layoutleftPath: "leftPath",
                rightElementForm:{rightElementName: "test"}
            },
            errors:{
                home: {rightElementName: "test"}
            },
            touched:{
                home: {rightElementName: "test"}
            }
            
        },
        formName: "home",
        changeConfig:{
            leftCard:{
                changeType:"left",
                mappings:[{value: "test", expression:"test", mapElement:"leftElement" , name:"leftElement"}],
                element:[{labelTest:"labelTest", name:"leftElement"}]
            },
            rightCard:{
                changeType:"right",
                mappings:[{value: "test", expression:"test", mapElement:"rightElementName" , name:"rightElement"}],
                element:[ {labelTest:"labelTest", name:"rightElement"}]
            }
        },
        // elements:[{label:["labelTest", "two"]},"two"]
        elements:[[{label:"labelTest"},{name:"rightElementName"},{getValuesFrom:"rightElementForm" }]]

    }
    let store;
    let wrapper;
   
    function createTestStore() {
      const store = configureStore({reducer});
      return store;
    }
    beforeEach(() => {
      store = createTestStore();
    });
  
    it('should render without crashing', () => {
        mount( 
        <Provider store={store}>
            <ChangeBox {...props}/>
        </Provider>
        );
    });
    
    it('should pass shallow snapshot test', () => {
        const wrapper = shallow(
          <Provider store={store}>
              <ChangeBox  {...props} />
            </Provider>
        );
        expect(wrapper).toMatchSnapshot();
    });
    it('should pass render snapshot test', () => {
        const wrapper = mount(
          <Provider store={store}>
              <ChangeBox  {...props} />
            </Provider>
        );
        expect(wrapper).toMatchSnapshot();
    });
   
})