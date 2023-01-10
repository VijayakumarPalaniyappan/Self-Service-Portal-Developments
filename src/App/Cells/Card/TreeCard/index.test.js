import React from 'react'

import { configure, mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import TreeCard from './index';
import { act } from 'react-dom/test-utils';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import reducer from '../../../../Store/Slices/reducer';
import { Link, MemoryRouter } from 'react-router-dom';

configure({ adapter: new Adapter() });

describe("Tests for rendering TreeCard", () => {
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
    element: {name: "test", image: "test", cardMembers:["one"]},
    content: {
      layout:{
        viewType:  "display",
        panelsData: {display: {cards: [[[
          {cardElements:[
            {panelHeader: {elements:{one: "one"} }},
            {panelBody: {elements:{type: "panelCard"}, cardMember:{cardElements: {one: "one"}} }},
            {panelFooter: {elements:{one: "one"} }},


          ]}
        ]]]}},
        onLoadApiCall: "test",
        modals: ["one"],
        cardBorder: "test",

      },
      forms: { one: {skipStep: "test", innerForm: "test", path: "AddEmployee"}}
    },
  
    contentData: {
      apiError: "one",
      panelsData: {
        display: {
          cards:[
          //  [ {elements:["test", "two"]}, {coloumConfig: { className: "one"}}], 
           {multipleColoumsCard: "test"},
           {elements: ["one"]}
          ]}},
     
    },
    eee: {one: "one"},
    formik: {
      values: "test",
      errors: {page: {test: "test"}}
    },
    formName: "page",
    result: {test: "test"}
  };
  let wrapper;
  
  it('should render without crashing', () => {
    // mount( 
    //   <Provider store={store}>
    //       <TreeCard {...props} />
    //   </Provider>);
  });
 
   it('should pass mount snapshot', () => {
  //    mount( 
  //      <Provider store={store}>
  //          <TreeCard {...props} />
  //      </Provider>);
  //       expect(wrapper).toMatchSnapshot();
   });
  });