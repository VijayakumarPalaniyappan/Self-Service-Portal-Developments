import React from 'react'

import { configure, mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import Modal from './index';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import reducer from '../../../Store/Slices/reducer';

configure({ adapter: new Adapter() });
const props = require('./test.helper.json');



const propNoValue = 
{   "formik":
{
    "values": {
        "homePage": {
            "submissionDate": "today"
        },
        "submissionDate":{
            "recentDate": "today"
        }
    },
    "errors": {},
    "touched": {},
    "isSubmitting": false,
    "isValidating": false,
    "submitCount": 0,
    "initialValues": {
        "homePage": {
            "recentDate": "today"
        }
    },
    "initialErrors": {},
    "initialTouched": {},
    "isValid": true,
    "dirty": false,
    "validateOnBlur": true,
    "validateOnChange": true,
    "validateOnMount": false
},
"formName": "homePage",
"element": {
    "type": "readOnly",
    "name": "submissionDate",
    "label": "Submission Date",
    "placement": " col-12 col-md-6 col-lg-6 mb-2",
    "value": "",
    "image": "number.png",
    "config": {
        "valueType": "date",
        "format": "MM/DD/YYYY",
        "className" : "test", 
        "placementClass" : "test", 
        "parentClass" : "test",
        "listClassName" : "test"
    },
        "selectOptions" :[{"key" : "value" , "value": "", "label" : "test", "status" : "test"},
                            {"key" : "value" , "value": "abc", "label" : "test", "status" : "test"}]

},
//   onClick: jest.fn(() => {jest.fn((item, name) => {})}),
//"selectOptions" :[{"key" : "value" , "value": "", "label" : "test", "status" : "test"}]


}

describe("Tests for rendering Modal Component", () => {
    let store;
    let wrapper;
   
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
        <Provider store={store}>
            <Modal {...props}/>
        </Provider>
        );
    });
    
    it('should pass shallow snapshot test', () => {
        const wrapper = shallow(
          <Provider store={store}>
              <Modal  {...props} />
            </Provider>
        );
        expect(wrapper).toMatchSnapshot();
    });
   
})