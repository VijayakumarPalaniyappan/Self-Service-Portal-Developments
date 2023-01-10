import React from 'react'

import { configure, mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import StepperNavigation from './index';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import reducer from '../../../../Store/Slices/reducer';
import { act } from 'react-dom/test-utils';

configure({ adapter: new Adapter() });

describe("Tests for rendering StepperNavigation Component-en", () => {

    let props = {
      content: {
        forms: {
          one:{
            displayName:"test",
          }
        },
        statusIcons: "test"
      },      
      // stepKeys: [{one: "one"}],
      stepKeys: [ "one"],

      checkStatus: () => {},
      goBackStep: () => {}
    };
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
      shallow( 
          <Provider store={store}>
            <StepperNavigation {...props} />
          </Provider>
      );
    });
    
    it('should pass shallow snapshot test', () => {
      shallow( 
          <Provider store={store}>
            <StepperNavigation {...props}/>
         </Provider>
      );
        expect(wrapper).toMatchSnapshot();
    });
    it('should pass mount snapshot test', () => {
      mount( 
          <Provider store={store}>
            <StepperNavigation {...props}/>
          </Provider>
      );
        expect(wrapper).toMatchSnapshot();
    });
    it('should call onClick()', () => {
      wrapper = mount( 
          <Provider store={store}>
            <StepperNavigation {...props} />
          </Provider>
      );
      wrapper.find('a').at(0).prop("onClick")(); 
  });
    // it('should call onClick()', () => {
    //   wrapper = mount( 
    //     <MemoryRouter >
    //       <Provider store={store}>
    //         <NavigationBar {...content} />
    //       </Provider>
    //     </MemoryRouter >
    //   );
    //   act( () => {
    //     wrapper.find('Icon').at(0).prop("onClick")(); 
    //   });
    //   wrapper.update();
    //   act( () => {
    //    wrapper.find('Backdrop').at(0).prop("click")();  
    //   })
    // });

  
})
