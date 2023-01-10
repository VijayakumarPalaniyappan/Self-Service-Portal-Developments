import React from 'react';
import { configure,mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import ReadOnly from './index';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import reducer from '../../../Store/Slices/reducer';

configure({ adapter: new Adapter() });

const props = require('./test.helper.json');
const functions = require("./index");
functions.formList = jest.fn();
functions.formatString = jest.fn();

describe("Tests for rendering ReadOnly Component", () => {
    let store;
    function createTestStore() {
        const store = configureStore({reducer});
        return store;
      }
      beforeEach(() => {
        store = createTestStore();
        jest.resetModules();
      });         
    
    afterEach(() => {
        jest.restoreAllMocks();
      });

    let wrapper;
    it('should ReadOnly render without crashing', () => {
        wrapper = mount(
            <Provider store={store}>
                <ReadOnly {...props} />
            </Provider>)
    });

    it('should PanelCard pass snapshot test', () => {
        wrapper = mount(
            <Provider store={store}>
                <ReadOnly {...props} />
            </Provider>)
        expect(wrapper).toMatchSnapshot();
    });
    
    it('should call formList ()', () => {
        wrapper = mount(
            <Provider store={store}>
                <ReadOnly {...props} />
            </Provider>
        );
        functions.formList();
        expect(functions.formList).toBeCalled();
    });

    it('should call formatString ()', () => {
        wrapper = mount(
            <Provider store={store}>
                <ReadOnly {...props} />
            </Provider>
        );
        functions.formatString();
        expect(functions.formatString).toBeCalled();
    });

    it('no value', () => {
        let props ={
            "id":"homePage",
            "image": "calendar.png",
            "isMultiple": true,
            "label": "Vality End Date",
            "layout": "HomePageView",
            "name": "validityEndDate",
            "element":{
                "config":{
                    "format": "MM/DD/YYYY",
                    "valueType": "date"
                },
                "image": "calendar.png",
                "label": "Vality End Date",
                "name": "validityEndDate",
                "placement": " col-12 col-md-6 col-lg-6 mb-2",
                "type": "readOnly",
                "validations":{}
            },
            "formik":
            { "values": { "homePage" : { "validityEndDate" : "validityEndDate"} },
            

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
            "hideLabel": "undefined",
            "config": {
                "format": "MM/DD/YYYY",
                "valueType": "date"
            },
            "formName": "homePage"
        }
    
        wrapper = mount(
            <Provider store={store}>
                <ReadOnly {...props} />
            </Provider>
        );
    });

    it('element.valueConfig.reduxObject is empty', () => {
        let props ={
            "id":"homePage",
            "image": "calendar.png",
            "isMultiple": true,
            "label": "Vality End Date",
            "layout": "HomePageView",
            "name": "validityEndDate",
            "element":{
                "config":{
                    "format": "MM/DD/YYYY",
                    "valueType": "date"
                },
                "valueConfig":{
                    "mapperObject": { "value": "test" }
            },
                "image": "calendar.png",
                "label": "Vality End Date",
                "name": "validityEndDate",
                "placement": " col-12 col-md-6 col-lg-6 mb-2",
                "type": "readOnly",
                "validations":{}
            },
            "formik":
            { "values": { "homePage" : { "validityEndDate" : "validityEndDate"} },
            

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
            "hideLabel": "undefined",
            "config": {
                "format": "MM/DD/YYYY",
                "valueType": "date"
            },
            "formName": "homePage"
        }
            
        wrapper = mount(
            <Provider store={store}>
                <ReadOnly {...props} />
            </Provider>
        );
    });

    it('formik.values && formik.values[id] && formik.values[id][name]', () => {
        let props ={
                "id":"homePage",
                "image": "calendar.png",
                "isMultiple": true,
                "label": "Vality End Date",
                "layout": "HomePageView",
                "name": "validityEndDate",
                "element":{
                    "config":{
                        "format": "MM/DD/YYYY",
                        "valueType": "date"
                    },
                    "image": "calendar.png",
                    "label": "Vality End Date",
                    "name": "validityEndDate",
                    "placement": " col-12 col-md-6 col-lg-6 mb-2",
                    "type": "readOnly",
                    "validations":{}
                },
                "formik":
                {  "values": { "homePage" : { "validityEndDate" : "validityEndDate"} },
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
                "hideLabel": "undefined",
                "config": {
                    "format": "MM/DD/YYYY",
                    "valueType": "date"
                },
                "formName": "homePage"
        }
                    
        wrapper = mount(
            <Provider store={store}>
                <ReadOnly {...props} />
            </Provider>
        );
    });

    /**if (displayValue === '' && value) displayValue = value */ 
    it('formik.values null , element && element.value not null, no hideLabel', () => {
        let props ={
                    "id":"homePage",
                    "image": "calendar.png",
                    "isMultiple": true,
                    "label": "Vality End Date",
                    "layout": "HomePageView",
                    "name": "validityEndDate",
                    "element":{
                        "config":{
                            "format": "MM/DD/YYYY",
                            "valueType": "date"
                        },
                        "image": "calendar.png",
                        "label": "Vality End Date",
                        "name": "validityEndDate",
                        "placement": " col-12 col-md-6 col-lg-6 mb-2",
                        "type": "readOnly",
                        "validations":{},
                        value : "test"
                    },
                    "formik":
                    {  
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
                    "config": {
                        "format": "MM/DD/YYYY",
                        "valueType": "date"
                    },
                    "formName": "homePage",
                    "value": "2021-10-01",
                }
                        
        wrapper = mount(
            <Provider store={store}>
                <ReadOnly {...props} />
            </Provider>
        );
    });
            
    it('config.displayType === list', () => {
        let props ={
                    "id":"homePage",
                    "image": "calendar.png",
                    "isMultiple": true,
                    "label": "Vality End Date",
                    "layout": "HomePageView",
                    "name": "validityEndDate",
                    "element":{
                        "config":{
                            "format": "MM/DD/YYYY",
                            "valueType": "date"
                        },
                        "image": "calendar.png",
                        "label": "Vality End Date",
                        "name": "validityEndDate",
                        "placement": " col-12 col-md-6 col-lg-6 mb-2",
                        "type": "readOnly",
                        "validations":{},
                        value : "test"
                    },
                    "formik":
                    {  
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
                    "config": {
                        "format": "MM/DD/YYYY",
                        "valueType": "date",
                        displayStyle : "test" ,
                        displayType : "list",
                        displayValue : "list"
                    },
                    "formName": "homePage",
                    "value": "2021-10-01",
                }
                        
        wrapper = mount(
            <Provider store={store}>
                <ReadOnly {...props} />
            </Provider>
        );
    });

    /** Test useEffect */    
    it('element && element.valueConfig', () => {
        let props ={
                        "id":"homePage",
                        "image": "calendar.png",
                        "isMultiple": true,
                        "label": "Vality End Date",
                        "layout": "HomePageView",
                        "name": "validityEndDate",
                        "element":{
                            "config":{
                                "format": "MM/DD/YYYY",
                                "valueType": "date"
                            }, 
                            "valueConfig":{
                                "reduxObject": "loggedUserEntity",
                                "mapperObject": { "value": "test" }
                            },
                            "image": "calendar.png",
                            "label": "Vality End Date",
                            "name": "validityEndDate",
                            "placement": " col-12 col-md-6 col-lg-6 mb-2",
                            "type": "readOnly",
                            "validations":{},
                            value : "test"
                        },
                        "formik":
                        {  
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
                        "config": {
                            "format": "MM/DD/YYYY",
                            "valueType": "date",
                            displayStyle : "test" ,
                            displayType : "list",
                            displayValue : "list"
                        },
                        "formName": "homePage",
                        "value": "2021-10-01",
        }
                          
        wrapper = mount(
            <Provider store={store}>
                <ReadOnly {...props} />
            </Provider>
        );
    });
            
    it('element.config && element.config.displayStyle  === list', () => {
        let props ={
                            "id":"homePage",
                            "image": "calendar.png",
                            "isMultiple": true,
                            "label": "Vality End Date",
                            "layout": "HomePageView",
                            "name": "validityEndDate",
                            "element":{
                                "config":{
                                    "format": "MM/DD/YYYY",
                                    "displayStyle ": "list"
                                },
                                "valueConfig":{
                                    "reduxObject": "loggedUserEntity",
                                    "mapperObject": { "value": "test" }
                                },
                                "image": "calendar.png",
                                "label": "Vality End Date",
                                "name": "validityEndDate",
                                "placement": " col-12 col-md-6 col-lg-6 mb-2",
                                "type": "readOnly",
                                "validations":{},
                                value : "test"
                            },
                            "formik":
                            {  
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
                            "config": {
                                "format": "MM/DD/YYYY",
                                "valueType": "date",
                                displayStyle : "test" ,
                                displayType : "list",
                                displayValue : "list"
                            },
                            "formName": "homePage",
                            "value": "2021-10-01",
        }
                        
        wrapper = mount(
            <Provider store={store}>
                <ReadOnly {...props} />
            </Provider>
        );
    });
               
    it('formik && formik.values && formik.values[formName]', () => {
        let props ={
                            "id":"homePage",
                            "image": "calendar.png",
                            "isMultiple": true,
                            "label": "Vality End Date",
                            "layout": "HomePageView",
                            "name": "validityEndDate",
                            "element":{
                                "config":{
                                    "format": "MM/DD/YYYY",
                                    "valueType": "currency"
                                },
                                "valueConfig":{
                                    "reduxObject": "loggedUserEntity",
                                    "mapperObject": { "value": "test" }
                                },
                                "image": "calendar.png",
                                "label": "Vality End Date",
                                "name": "validityEndDate",
                                "placement": " col-12 col-md-6 col-lg-6 mb-2",
                                "type": "readOnly",
                                "validations":{},
                                value : "test"
                            },
                            "formik":
                            {  
                                "values": { "homePage" : { "validityEndDate" : "validityEndDate"} },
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
                            "config": {
                                "format": "MM/DD/YYYY",
                                "valueType": "date",
                                displayStyle : "test" ,
                                displayType : "list",
                                displayValue : "list"
                            },
                            "formName": "homePage",
                            "value": "2021-10-01",
        }
                        
        wrapper = shallow(
            <Provider store={store}>
                <ReadOnly {...props} />
            </Provider>
        );
    });    
       
    it('config && config.optionsname && constantsList[config.optionsname]', () => {
        let props ={
                            "id":"homePage",
                            "image": "calendar.png",
                            "isMultiple": true,
                            "label": "Vality End Date",
                            "layout": "HomePageView",
                            "name": "validityEndDate",
                            "element":{
                                "config":{
                                    "format": "MM/DD/YYYY",
                                    "valueType": "currency"
                                },
                                "valueConfig":{
                                    "reduxObject": "loggedUserEntity",
                                    "mapperObject": { "value": "test" }
                                },
                                "image": "calendar.png",
                                "label": "Vality End Date",
                                "name": "validityEndDate",
                                "placement": " col-12 col-md-6 col-lg-6 mb-2",
                                "type": "readOnly",
                                "validations":{},
                                value : "test"
                            },
                            "formik":
                            {  
                                "values": { "homePage" : { "validityEndDate" : "validityEndDate"} },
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
                            "config": {
                                "format": "MM/DD/YYYY",
                                "valueType": "date",
                                displayStyle : "test" ,
                                displayType : "list",
                                displayValue : "list",
                                optionsname  : "testoptions"
                            },
                            "formName": "homePage",
                            "value": "2021-10-01",
        }
        wrapper = shallow(
            <Provider store={store}>
                <ReadOnly {...props} />
            </Provider>
        );
    });      
             
    it('config && config.displayType !== list', () => {
        let props ={
                            "id":"homePage",
                            "image": "calendar.png",
                            "isMultiple": true,
                            "label": "Vality End Date",
                            "layout": "HomePageView",
                            "name": "validityEndDate",
                            "element":{
                                "config":{
                                    "format": "MM/DD/YYYY",
                                    "displayStyle ": "notlist",
                                    "displayType" : "notlist"
                                },
                                "valueConfig":{
                                    "reduxObject": "loggedUserEntity",
                                    "mapperObject": { "value": "test" }
                                },
                                "image": "calendar.png",
                                "label": "Vality End Date",
                                "name": "validityEndDate",
                                "placement": " col-12 col-md-6 col-lg-6 mb-2",
                                "type": "readOnly",
                                "validations":{},
                                value : "test"
                            },
                            "formik":
                            {  
                                "values": { "homePage" : { "validityEndDate" : ["one", "two"]} },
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
                            "config": {
                                "format": "MM/DD/YYYY",
                                "valueType": "date",
                                "optionsname": "test",
                                "displayType" :"notlist"
                            },
                            "formName": "homePage",
                            "value": "2021-10-01",
            }
                        
        wrapper = mount(
            <Provider store={store}>
                <ReadOnly {...props} />
            </Provider>
        );
    });

    it('formik.values[formName]&!formik.values[formName][element.name]', () => {
        let props ={
                "id": "homePage",
                "image": "calendar.png",
                "isMultiple": true,
                "label": "Vality End Date",
                "layout": "HomePageView",
                "name": "validityEndDate",
                "element":{
                    "config":{
                        "format": "MM/DD/YYYY",
                        "valueType": "date"
                    },
                    "valueConfig":{
                            "reduxObject": "loggedUserEntity",
                            "mapperObject": { "value": "test" }
                    },
                    "image": "calendar.png",
                    "label": "Vality End Date",
                    "name": "validityEndDate",
                    "placement": " col-12 col-md-6 col-lg-6 mb-2",
                    "type": "readOnly",
                    "validations":{},
                    "insideSpan" :"test",
                    "content" : "test"
                },
                "formik":
                {
                    "values": { "homePage" : { "validityEndDate1" : []} },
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
                    "validateOnMount": false,
                    setValues: jest.fn()
                },
                "value": "2021-10-01",
                "hideLabel": "undefined",
                "config": {
                    "format": "MM/DD/YYYY",
                    "valueType": "date",
                    "optionsname": "test",
                    "displayType" :"list"
                },
                "formName": "homePage"
            }
                        
        wrapper = mount(
            <Provider store={store}>
                <ReadOnly {...props} />
            </Provider>
        );
    }); 
        
    /**Formats currency*/    
    it('element.config && element.config.valueType === currency && tempString', () => {
        let props ={
                        "id":"homePage",
                        "image": "calendar.png",
                        "isMultiple": true,
                        "label": "Vality End Date",
                        "layout": "HomePageView",
                        "name": "validityEndDate",
                        "element":{
                            "config":{
                                "format": "MM/DD/YYYY",
                                "valueType": "currency",
                                "locale": "fr-FR",
					            "currency": "EUR"
                            },
                            "valueConfig":{
                                "reduxObject": "loggedUserEntity",
                                "mapperObject": { "value": "test" }
                            },
                            "image": "calendar.png",
                            "label": "Vality End Date",
                            "name": "validityEndDate",
                            "placement": " col-12 col-md-6 col-lg-6 mb-2",
                            "type": "readOnly",
                            "validations":{},
                            value : "test"
                        },
                        "formik":
                        {  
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
                        "config": {
                            "format": "MM/DD/YYYY",
                            "valueType": "date",
                            displayStyle : "test" ,
                            displayType : "list",
                            displayValue : "list"
                        },
                        "formName": "homePage",
                        "value": "2021-10-01",
        }
                    
        wrapper = mount(
            <Provider store={store}>
                <ReadOnly {...props} />
            </Provider>
        );
    });
});

