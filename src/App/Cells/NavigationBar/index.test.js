import React from 'react'

import { configure, mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import NavigationBar from './index';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import reducer from '../../../Store/Slices/reducer';
import { Link, MemoryRouter } from 'react-router-dom';
import { act } from 'react-dom/test-utils';

configure({ adapter: new Adapter() });

describe("Tests for rendering NavigationBar Component-en", () => {
    let currentLanguage = 'en'
    let userAuth =  {
      data: {},
      loading: false,
      lastFetch: null,
      userType: 'Employer',
      environment: 'Acceptance 6.0 French'
    };
    //let content = require(`./Content/${userAuth.userType}/${currentLanguage}.json`);

    let content = require('./test-helper.json');    
    let wrapper;
    let store;
    function createTestStore() {
        const store = configureStore({reducer});
        return store;
      }
      beforeEach(() => {
        store = createTestStore();
        jest.resetModules();
      });    
    it('should render without crashing', () => {
      mount( 
        <MemoryRouter >
          <Provider store={store}>
            <NavigationBar {...content} />
          </Provider>
        </MemoryRouter >
      );
    });
    
    it('should pass shallow snapshot test', () => {
      mount( 
        <MemoryRouter >
          <Provider store={store}>
            <NavigationBar {...content}/>
          </Provider>
        </MemoryRouter >
      );
        expect(wrapper).toMatchSnapshot();
    });

    it('should call onClick()', () => {
      wrapper = mount( 
        <MemoryRouter >
          <Provider store={store}>
            <NavigationBar {...content} />
          </Provider>
        </MemoryRouter >
      );
      act( () => {
        wrapper.find('Icon').at(0).prop("onClick")(); 
      });
      wrapper.update();
      act( () => {
       wrapper.find('Backdrop').at(0).prop("click")();  
      })
    });

    it('should call resetDrawerState()', () => {
      wrapper = mount( 
        <MemoryRouter >
          <Provider store={store}>
            <NavigationBar {...content} />
          </Provider>
        </MemoryRouter >
      );
      //console.log(wrapper.debug())
      act( () => {
        wrapper.find('NavItem').at(0).prop("handleOnClick")('GROUP INFORMATION');  
      });
    });
})
// describe("Tests for rendering Footer Component-fr", () => {
//   let currentLanguage = 'fr'
//   let content = require(`./Content/${currentLanguage}.json`);
//   let wrapper;
//   let store;
//   function createTestStore() {
//       const store = configureStore({reducer});
//       return store;
//     }
//     beforeEach(() => {
//       store = createTestStore();
//       jest.resetModules();
//     });    
//   it('should render without crashing', () => {
//     mount( 
//       <MemoryRouter >
//         <Provider store={store}>
//           <NavigationBar {...content}/>
//         </Provider>
//       </MemoryRouter >
//     );
//   });
  
//   it('should pass shallow snapshot test', () => {
//     mount( 
//       <MemoryRouter >
//         <Provider store={store}>
//           <NavigationBar {...content}/>
//         </Provider>
//       </MemoryRouter >
//     );
//       expect(wrapper).toMatchSnapshot();
//   });
// })