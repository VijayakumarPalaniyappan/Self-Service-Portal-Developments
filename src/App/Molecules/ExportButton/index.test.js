import React from 'react'

import {  fireEvent, render, screen, waitFor } from '@testing-library/react';
import { configure, shallow, mount} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import ExportButton from './index';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import rootReducer from '../../../Store/Slices/reducer';
import ServiceHelper from '../../../App/Utils/Helper/MappingHelper';
import * as reactRedux from 'react-redux';
import reducer from '../../../Store/Slices/reducer';
configure({ adapter: new Adapter() });

describe("Tests for rendering ExportButton Component", () => {

    let props = {
        content:"test",
        formik:{
            values:{
                layoutrightPath: "rightPath",
                layoutleftPath: "store.auth.loggedUserEntity.data?._Result"
            },
            
        },
        changeConfig:{
            leftCard:{
                changeType:"test",
                mappings:[{value: "test", expression:"test"}],
                element:[{labelTest:"labelTest"}]
            },
            rightCard:{
                changeType:"test",
                mappings:[{value: "test", expression:"test"}],
                element:[{labelTest:"labelTest"}]
            }
        },
        tableHeader:[{value:"labelTest"},"two"],
        data:[{value:"labelTest"}],
        tableRow:[{value:{one:"one"}, config:{displayName:"etest"}, one:"test"}],
        onClick: jest.fn()
    };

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
            <ExportButton {...props}/>
        </Provider>
        );
    });
    
    it('should pass render snapshot test', () => {
        const wrapper = mount(
          <Provider store={store}>
              <ExportButton  {...props} />
            </Provider>
        );
        expect(wrapper).toMatchSnapshot();
    });

    it('should exportResults()', () => {
        global.URL.createObjectURL = jest.fn();
        wrapper = mount( 
        <Provider store={store}>
            <ExportButton {...props} onClick={props.onClick()}/>
        </Provider>
        );
        wrapper.find('Button').simulate('click', {preventDefault: jest.fn()});
    });
   
})