import React from 'react'

import { configure, shallow, mount} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import SelectList from './index';

configure({ adapter: new Adapter() });
const helpers = require('./index.js');

helpers.handleFocus = jest.fn();
helpers.eval = jest.fn();
const setOptionsMock = jest.fn();

const setDefaultValueMock = jest.fn();
const useOptionsMock = (useState) => [useState, setOptionsMock];
const useDefaultValueMock = (useState) => [useState, setDefaultValueMock];

jest.spyOn(React, 'useState').mockImplementation(useOptionsMock);
jest.spyOn(React, 'useState').mockImplementation(useDefaultValueMock);
const props = require('./test.helper.json');

const propNoValue = {   
    "formik":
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
}

describe("Tests for rendering SelectList Component", () => {
 
    it('should render without crashing', () => {
      shallow(<SelectList {...props}/>);
    });
    
    it('should pass shallow snapshot test', () => {
        const wrapper = shallow(<SelectList  {...props} />);
        expect(wrapper).toMatchSnapshot();
    });
   
    it('should call setIsOpen()', () => {
      const setIsOpen = jest.fn();
      const showDropdownSpy = jest.fn().mockName('showDropdown');
      showDropdownSpy.mockImplementation(setIsOpen());
      showDropdownSpy();
    });
    
    it('props.element.config.parentClass is null', () => {
      const props = require('./test.helperNoParentClass.json');
      mount(<SelectList  {...props} />);
    });

    it('props.element.config.placementClass is null', () => {
        const props = {   
            "formik":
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
                    "parentClass" : "test",
                    "listClassName" : "test"
                }
            },
            "selectOptions" :[{"key" : "value" }],
            setContractInformation : jest.fn()
        };
        mount(<SelectList  {...props} />);
    });

    it('props.element.config.className is null', () => {
      const props = {   
        "formik":{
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
                "parentClass" : "test",
                "listClassName" : "test",
                "placementClass" : "test", 
            }
        },
        "selectOptions" :[{"key" : "value" }]
      };
      mount(<SelectList  {...props} />);
    });

    it('props.element.config.listClassName is null', () => {
      const props = {   
        "formik":{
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
                "parentClass" : "test",
                "placementClass" : "test", 
                "className" : "test", 
            }
        },
        "selectOptions" :[{"key" : "value" }]
      };
      mount(<SelectList  {...props} />);
    });
    
    it('labelItem !== value', () => {
        mount(<SelectList {...propNoValue}  />);
    });

    it('click handler', () => {
        const props = {   
            "formik":{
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
                }
            },
            onClick : jest.fn(),
            "selectOptions" :[
                {"key" : "value" , "value": "", "label" : "test", "status" : "test"},
                {"key" : "value" , "value": "click handler", "label" : "test", "status" : "test"}
            ]
        };
        const wrapper = mount(<SelectList  {...props} onClick={props.onClick()}/>);
        const list = wrapper.find('div').at(2);
        expect(list.length).not.toBe(0); 
        list.at(0).simulate('click');
        expect(props.onClick).toHaveBeenCalled();
    });

    it('chooseItem()', () => {
        const props = {   
            "formik":{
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
                "validateOnMount": false,
                setValues : jest.fn()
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
                }
            },
            onClick : jest.fn(),
            setContractInformation : jest.fn(),
            "selectOptions" :[
                {"key" : "value" , "value": "", "label" : "test", "status" : "test"},
                {"key" : "value" , "value": "click handler", "label" : "test", "status" : "test"}
            ]
        };
        const wrapper = mount(<SelectList  {...props} onClick={props.onClick()}/>);
        const list = wrapper.find('.py-2');
        expect(list.length).not.toBe(0); 
        list.at(0).simulate('click');
        expect(props.onClick).toHaveBeenCalled();
    });

    it('click handler-showDropdown()', async() => {
        const props = {   
            "formik":{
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
                }
            },
            onClick : jest.fn(),
            "selectOptions" :[
                {"key" : "value" , "value": "", "label" : "test", "status" : "test"},
                {"key" : "value" , "value": "click handler", "label" : "test", "status" : "test"}
            ]
        };
        const wrapper = mount(<SelectList  {...props} onClick={props.onClick()}/>);
        const btn = wrapper.find('div');
        expect(btn.length).not.toBe(0); 
        btn.at(2).simulate('click');
        expect(props.onClick).toHaveBeenCalled();
      });
})

describe("Tests for rendering SelectList", () => {
    const propNoValue = {   
        "formik":{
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
            "selectOptions" :[
                {"key" : "value" , "value": "", "label" : "test", "status" : "test"},
                {"key" : "value" , "value": "abc", "label" : "test", "status" : "test"}
            ]
        },
    };
    it('labelItem !== value', () => {
        mount( <SelectList {...propNoValue}  />);
    });
});
      
describe("Tests for rendering w/o formik values", () => {
    let props = {   
        "formik":{
            "values": {
                "homePage": {
                    "subDate": "today"
                },
                "submDate":{
                    "recenDate": "today"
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
            "subElement" :{
                "name" : "test",
                "labelClassName" : "date-card-element-label"
            }
        },
        "selectOptions" :[{"key" : "value" }]
    };
    it('should render without crashing', () => {
      shallow( <SelectList {...props}/> );
    });
    
    it('should pass mount snapshot test', () => {
        const wrapper = mount(
          <SelectList  {...props} />);
        expect(wrapper).toMatchSnapshot();
    });

    it('should pass shallow snapshot test', () => {
        const wrapper = shallow(
          <SelectList  {...props} />);
        expect(wrapper).toMatchSnapshot();
    });
})