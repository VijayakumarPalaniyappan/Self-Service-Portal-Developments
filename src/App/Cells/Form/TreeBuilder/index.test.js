import React from 'react'

import { configure, mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import TreeBuilder from './index';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import reducer from '../../../../Store/Slices/reducer';
import * as dataService from '../../../../Common/Services/DataService';
import axios from 'axios';

configure({ adapter: new Adapter() });


dataService.getAPIResponse = jest.fn().mockImplementation(() => {
  return {
     data: 'hello'
   }
});
jest.mock('axios');
describe("Tests for rendering TreeBuilder Component-en", () => {

  let props= {
    content: {
      forms: {
        StepFormBuilder:{
          name:"test",
          titleImage:"test",
          title: "test",
          actionCall: "test",
          treedata:{one: "one"}
        }
      }
    },
    data: {email: "test"},
    contentData: {
      formsList: {StepFormBuilder:{treedata:'StepFormBuilder'}},
      displayMode:{
        StepFormBuilder: "test"
      }
    },
    updateFormData: jest.fn(),
    SetContentData: () => {},
    tableRowMapper:() => {},

    titleImage:"test",
    title: "test",
    
    elements: [[
      {elementRows: [
        {elementCols:{ required:"required", value: "test", vrequired: "vrequired"}},
        {displayMode: {StepFormBuilder: "test"}},{ placement: "test"}
      ]},
      {name: "required",validations: "required", value: "value", placement: "test"}
    ]],
   
    formName: "StepFormBuilder",
    cardBorder: "test",
    isMultiple: true,
    multiConfig: {
      tableRow: "test",
      maxAdds: 1,
      tableHeader: "test"
    },
    formik:{
      values:{
         name: "StepFormBuilder"
      },
      touched:{
        StepFormBuilder:{test:"test"},
      },
      errors:{
        StepFormBuilder:{test:"test"},
      },
    },
    eee: {nameValuePairs:{StepFormBuilder:[{page:"homepage"}]}},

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
    it('should render without crashing', async () => {
     
     axios.get.mockImplementation(() =>{return ({data: "mockdata"})});
     //let result = await dataService.getAPIResponse();
      shallow( 
          <Provider store={store}>
            <TreeBuilder {...props} />
          </Provider>
      );
    });
    
    it('should pass shallow snapshot test', () => {
      shallow( 
          <Provider store={store}>
            <TreeBuilder {...props}/>
          </Provider>
      );
        expect(wrapper).toMatchSnapshot();
    });
    it('should pass mount snapshot test', () => {
      mount( 
          <Provider store={store}>
            <TreeBuilder {...props}/>
          </Provider>
      );
        expect(wrapper).toMatchSnapshot();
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
