import React from 'react'

import { configure, mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import Footer from './index';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import reducer from '../../../Store/Slices/reducer';
import { Link, MemoryRouter } from 'react-router-dom';

configure({ adapter: new Adapter() });

describe("Tests for rendering Footer Component-en", () => {
    let currentLanguage = 'en'
    let props = require(`./Content/${currentLanguage}.json`);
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
            <Footer {...props}/>
          </Provider>
        </MemoryRouter >
      );
    });
    
    it('should pass shallow snapshot test', () => {
      mount( 
        <MemoryRouter >
          <Provider store={store}>
            <Footer {...props}/>
          </Provider>
        </MemoryRouter >
      );
        expect(wrapper).toMatchSnapshot();
    });
})
describe("Tests for rendering Footer Component-fr", () => {
  let currentLanguage = 'fr'
  let props = require(`./Content/${currentLanguage}.json`);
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
          <Footer {...props}/>
        </Provider>
      </MemoryRouter >
    );
  });
  
  it('should pass shallow snapshot test', () => {
    mount( 
      <MemoryRouter >
        <Provider store={store}>
          <Footer {...props}/>
        </Provider>
      </MemoryRouter >
    );
      expect(wrapper).toMatchSnapshot();
  });
})