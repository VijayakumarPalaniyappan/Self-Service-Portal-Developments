import React from 'react'

import { configure, mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import Header from './index';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import reducer from '../../../Store/Slices/reducer';
import { Link, MemoryRouter } from 'react-router-dom';
import { apiReceived } from '../../../Store/Slices/Auth/userAuth/index';
import * as dataService from '../../../Common/Services/DataService';
import axios from 'axios';
import { reduxConstants } from '../../../Common/Constants/index';

configure({ adapter: new Adapter() });
reduxConstants.GetLoggedUserLegalEntity= jest.fn().mockImplementation(() => {
  return {
    uiPath: 'store.auth.loggedUserEntity.data?._Result'
  }
});
  
  
dataService.getAPIResponse = jest.fn().mockImplementation(() => {
  return {
     data: 'hello'
   }
});
jest.mock('axios');

describe("Tests for rendering Header Component-en", () => {
    let content = require('./test.helper.json');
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
   

    jest.mock('react-redux', () => ({
      useDispatch: () => mockUseDispatch(mockDispatch)
   })); 
    // const spy = jest.spyOn(store, 'dispatch');
    const mockUseDispatch = jest.fn();
    // const mockDispatch = jest.fn();
    const mockDispatch = new Promise((resolve, reject) => {})

    const mockSelector =  
      {loggedUserEntity: {uiPath: 'store.auth.loggedUserEntity.data?._Result'}
    };
    const mockUseSelector = jest.fn();
    
    jest.mock('react-redux', () => ({
       useDispatch: () => mockUseDispatch.mockReturnValue(mockDispatch),
       useSelector: () => mockUseSelector.mockReturnValue(mockSelector)
    }));
    
    it('should render without crashing', () => {
      axios.get.mockImplementation(() =>{return ({data: "mockdata"})});
      mockUseDispatch.mockReturnValue(mockDispatch);
      shallow( 
          <Provider store={store}>
            <MemoryRouter >
              <Header {...content}/>
            </MemoryRouter >
          </Provider>
      );
      
    });
    
    it('should pass shallow snapshot test', () => {
      mount( 
        <Provider store={store}>
            <MemoryRouter >
              <Header {...content}/>
            </MemoryRouter >
        </Provider>
      );
      expect(wrapper).toMatchSnapshot();
    });
    it('should call parentButtonAction()', () => {
      let onClick = jest.fn();
      let e = {target :{value: 1}}

      wrapper = mount( 
        <Provider store={store}>
            <MemoryRouter >
              <Header {...content}  />
            </MemoryRouter >
        </Provider>
      );
      wrapper.find('Header').find('Modal').at(0).prop("parentButtonAction")(e,content.headerElementss);  //parentButtonAction

    });

    it('should call parentOnChange()', () => {
      let onClick = jest.fn();
      wrapper = mount( 
        <Provider store={store}>
            <MemoryRouter >
              <Header {...content}  onClick={onClick()}/>
            </MemoryRouter >
        </Provider>
      );
      let event = {target :{value: 1}}
      wrapper.find('Header').find('Elementor').at(2).prop("parentOnChange")(event);  //parentOnChange
      
    });
});

describe("Tests for rendering Header Component-element.renderType === 'all'", () => {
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
  // const spy = jest.spyOn(store, 'dispatch');
  const mockUseDispatch = jest.fn();
  const mockDispatch = jest.fn();
  jest.mock('react-redux', () => ({
    useDispatch: () => mockUseDispatch.mockReturnValue(mockDispatch)
  }));
  it('should render without crashing', () => {
    let content = require('./test.helper-renderType-all.json');
    axios.get.mockImplementation(() =>{return ({data: "mockdata"})});
    mockUseDispatch.mockReturnValue(mockDispatch);
    mount( 
        <Provider store={store}>
          <MemoryRouter >
            <Header {...content} />
          </MemoryRouter >
        </Provider>
    );
    
  });
  
  it('should pass shallow snapshot test', () => {
    let content = require('./test.helper-renderType-all.json');
    mount( 
      <Provider store={store}>
          <MemoryRouter >
            <Header {...content}/>
          </MemoryRouter >
      </Provider>
    );
    expect(wrapper).toMatchSnapshot();
  });
  it('should call parentButtonAction()', () => {
    let content = require('./test.helper-renderType-all.json');
    let e = {target :{value: 1}}

    wrapper = mount( 
      <Provider store={store}>
          <MemoryRouter >
            <Header {...content}  />
          </MemoryRouter >
      </Provider>
    );
    wrapper.find('Header').find('Modal').at(0).prop("parentButtonAction")(e,content.headerElementss);  //parentButtonAction
  });

  it('should call parentOnChange()', () => {
    let content = require('./test.helper-renderType-all.json');
    let onClick = jest.fn();
    wrapper = mount( 
      <Provider store={store}>
          <MemoryRouter >
            <Header {...content}  onClick={onClick()}/>
          </MemoryRouter >
      </Provider>
    );
    let event = {target :{value: 1}}
    wrapper.find('Header').find('Elementor').at(2).prop("parentOnChange")(event);  //parentOnChange
  });
});
describe("Tests for rendering Header Component-element.renderType === 'app'", () => {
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
  // const spy = jest.spyOn(store, 'dispatch');
  const mockUseDispatch = jest.fn();
  const mockDispatch = jest.fn();
  jest.mock('react-redux', () => ({
    useDispatch: () => mockUseDispatch.mockReturnValue(mockDispatch)
  }));
  it('should render without crashing', () => {
    let content = require('./test.helper-renderType-app.json');
    axios.get.mockImplementation(() =>{return ({data: "mockdata"})});
    mockUseDispatch.mockReturnValue(mockDispatch);
    mount( 
        <Provider store={store}>
          <MemoryRouter >
            <Header {...content} />
          </MemoryRouter >
        </Provider>
    );
  });
  
  it('should pass shallow snapshot test', () => {
    let content = require('./test.helper-renderType-app.json');
    mount( 
      <Provider store={store}>
          <MemoryRouter >
            <Header {...content}/>
          </MemoryRouter >
      </Provider>
    );
    expect(wrapper).toMatchSnapshot();
  });
  it('should call parentButtonAction()', () => {
    let content = require('./test.helper-renderType-app.json');
    let e = {target :{value: 1}}
    wrapper = mount( 
      <Provider store={store}>
          <MemoryRouter >
            <Header {...content}  />
          </MemoryRouter >
      </Provider>
    );
    wrapper.find('Header').find('Modal').at(0).prop("parentButtonAction")(e,content.headerElementss);  //parentButtonAction
  });

  it('should call parentOnChange()', () => {
    let content = require('./test.helper-renderType-app.json');
    let onClick = jest.fn();
    wrapper = mount( 
      <Provider store={store}>
          <MemoryRouter >
            <Header {...content}  onClick={onClick()}/>
          </MemoryRouter >
      </Provider>
    );
    let event = {target :{value: 1}}
    wrapper.find('Header').find('Elementor').at(2).prop("parentOnChange")(event);  //parentOnChange
  });
})
// describe("Tests for rendering Header Component-fr", () => {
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
//           <Header {...content}/>
//         </Provider>
//       </MemoryRouter >
//     );
//   });
  
//   it('should pass mount snapshot test', () => {
//     mount( 
//       <MemoryRouter >
//         <Provider store={store}>
//           <Header {...content}/>
//         </Provider>
//       </MemoryRouter >
//     );
//     expect(wrapper).toMatchSnapshot();
//   });
// })