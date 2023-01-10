import React from 'react'

import { configure, mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import CardSelector from './index';
import { act } from 'react-dom/test-utils';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import reducer from '../../../../Store/Slices/reducer';

configure({ adapter: new Adapter() });

describe("Tests for rendering CardSelector", () => {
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
      element: {
        name: "elename"
      },
      result : {
        elename: {test: "test"},
        image: "test",
        cardMembers: ["one"]
      }
    };
 
  let wrapper;
  
  it('should render without crashing', () => {
    mount( 
      <Provider store={store}>
          <CardSelector {...props} />
      </Provider>);
  });
  it('should pass snapshot', () => {
    // $.fn.modal = jest.fn();
     shallow( 
       <Provider store={store}>
           <CardSelector {...props} />
       </Provider>);
        expect(wrapper).toMatchSnapshot();

   });
   it('should pass mount snapshot', () => {
    // $.fn.modal = jest.fn();
     mount( 
       <Provider store={store}>
           <CardSelector {...props} />
       </Provider>);
        expect(wrapper).toMatchSnapshot();

   });
  
  // it('should pass mount snapshot test', () => {
  //   //$.fn.modal = jest.fn();

  //   mount( 
  //     <Provider store={store}>
  //       {/* <MemoryRouter > */}
  //         <CardGenerator {...props} />
  //       {/* </MemoryRouter> */}
  //     </Provider>);
  //   expect(wrapper).toMatchSnapshot();
  // });


  
});
describe("Tests for rendering CardSelector-2", () => {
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
      element: {
        name: "elename",
        isNotMultiple: ""
      },
      result : {
        elename: {test: "test"},
        image: "test",
        cardMembers: ["one"]
      }
    };
 
  let wrapper;
  
  it('should render without crashing', () => {
    mount( 
      <Provider store={store}>
          <CardSelector {...props} />
      </Provider>);
  });
  it('should pass snapshot', () => {
    // $.fn.modal = jest.fn();
     shallow( 
       <Provider store={store}>
           <CardSelector {...props} />
       </Provider>);
        expect(wrapper).toMatchSnapshot();

   });
   it('should pass mount snapshot', () => {
    // $.fn.modal = jest.fn();
     mount( 
       <Provider store={store}>
           <CardSelector {...props} />
       </Provider>);
        expect(wrapper).toMatchSnapshot();

   });
});



