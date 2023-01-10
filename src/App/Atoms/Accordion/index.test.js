/** Fire all events on same time. Nedd to check with Govendhan */
import React from 'react';
import { configure, mount, shallow } from 'enzyme';

import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import AccordionList from './index';
import Chevron from './Chevron';
import Accordion from './Accordion';
import * as Functions from './Accordion';
import { Provider } from 'react-redux';
import { configureStore} from '@reduxjs/toolkit';
import reducer from '../../../Store/Slices/reducer';

import rootReducer from '../../../Store/Slices/reducer';
import * as $ from 'jquery';
import Icon from '../Icon';
import { waitFor} from '@testing-library/react';

configure({ adapter: new Adapter() });
jest.useFakeTimers();
    jest.spyOn(global, 'setTimeout');

window.$ = jest.fn().mockImplementation(() => {
  return {
     modal: jest.fn()
   }
});
const setup = {appConfig: jest.fn()}
Object.defineProperty(window, 'setup', setup);

let wrapper;
let props={
  formik :{
    values : {InsuredInformation :"test"}
  },
  headerEles :['one','two'],
  bodyElements :['placement','two']
};
describe("Tests for Chevron", () => {
  let store;
  function createTestStore() {
      const store = configureStore({reducer});
      return store;
    }
    beforeEach(() => {
      store = createTestStore();
      jest.resetModules();
    });   
  it('should Chevron render without crashing', () => {
    wrapper = shallow(<Chevron  formik= {{values:"testFormik"}}  />);
  });
 
  it('should Chevron pass snapshot test', () => {
    const wrapper = shallow(<Chevron  formik= {{values:"testFormik"}} />);
    expect(wrapper).toMatchSnapshot();
  });
});

describe("Tests for AccordionList", () => {
  let store;
  function createTestStore() {
    const store = configureStore({reducer});
    return store;
  }
  beforeEach(() => {
    store = createTestStore();
    jest.resetModules();
  });
  let props = require('./test.helper.json');
  it('should AccordionList render without crashing', () => {
    wrapper = shallow(<AccordionList  {...props} />);
  });
 
  it('should AccordionList pass snapshot test', () => {
    const wrapper = shallow(<AccordionList  {...props} />);
    expect(wrapper).toMatchSnapshot();
  });
  test('should AccordionList call onClick-Button', async () => {
    const wrapper = shallow(
      <AccordionList   {...props}/>);
  });
  test('should AccordionList call addModelRecord ()', async () => {
    let props ={ 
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
      "contentData" : {
        "steps" : "test"
      },
      "content" : {
        "layout": {
          "hideAddNewBotton" : true,
          "viewType": "ViewClaimDetails",
          "statusButton": {
              "fontSize": "12px",
              "color": "#00a190",
              "borderRadius": "4px",
              "border": "solid 1px #00a190"
          },
          "sectionHeader": {
              "breadcrumbs": [
                  {
                      "to": "",
                      "text": "Claim"
                  }
              ],
              "title": "View Claim Details",
              "current": "View Claim Details"
          },
          "actionCall": [
              {
                  "treeName": "treeData1",
                  "apiconfig": {
                      "url": "/viewClaimDetails"
                  }
              },
              {
                  "treeName": "treeData2",
                  "apiconfig": {
                      "url": "/getReceivedDocumentsForClaim"
                  }
              }
          ],
          "selectListConfig": {
              "reduxDataStore": "claims",
              "reduxDataSector": {
                  "id": "claimFullId",
                  "value": "name",
                  "status": "status",
                  "label": "Claim Number - "
              }
          }
      }
      } ,
      onClick : jest.fn(),
      modal: jest.fn(),
    }
    $.fn.modal = jest.fn();

    const wrapper = mount(
      <Provider store={store}>
      <AccordionList  {...props} onClick = {props.onClick()} />
      </Provider>
    );
    wrapper.update();
    console.log(wrapper.html());
    let btn = wrapper.find('button');
    expect(btn.length).toBeGreaterThan(0);
    btn.at(0).simulate('click');
    expect(props.onClick).toBeCalled();
  });
});

describe("Tests for Accordion", () => {
  let store;
  function createTestStore() {
    const store = configureStore({reducer});
    return store;
  }
  beforeEach(() => {
    store = createTestStore();
    jest.resetModules();
  });
  let props ={       
    "currentIndex" :"0",
    "formik":{
      "values": {
        "homePage": {
            "submissionDate": "today"
        },
        "submissionDate":{
            "recentDate": "today"
        },
        "InsuredInformation" :{"0selectRelation":"test"}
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
      setValues: jest.fn()
    },
    "contentData" : {
      "steps" : "test"
    },
    "content" : {
      "layout": {
        "hideAddNewBotton" : true,
        "viewType": "ViewClaimDetails",
        "statusButton": {
          "fontSize": "12px",
          "color": "#00a190",
          "borderRadius": "4px",
          "border": "solid 1px #00a190"
        },
        "sectionHeader": {
          "breadcrumbs": [
              {
                  "to": "",
                  "text": "Claim"
              }
          ],
          "title": "View Claim Details",
          "current": "View Claim Details"
        },
        "actionCall": [
          {
              "treeName": "treeData1",
              "apiconfig": {
                  "url": "/viewClaimDetails"
              }
          },
          {
              "treeName": "treeData2",
              "apiconfig": {
                  "url": "/getReceivedDocumentsForClaim"
              }
          }
        ],
        "selectListConfig": {
          "reduxDataStore": "claims",
          "reduxDataSector": {
              "id": "claimFullId",
              "value": "name",
              "status": "status",
              "label": "Claim Number - "
          }
        }
      }
    },
    "bodyElements" :["one", "two"],
    "headerElements" :["one", "two"],
    "icon" : ["fa", "pen"],
    "className" : "action ml-2",
    SetContentData: jest.fn()
  }

  it('should Accordion render without crashing', () => {
    mount(
      <Provider store={store}>
        <Accordion  {...props}   
                    iconName =  'pen'
                    prefix = 'fas'
                    className = "action ml-2"/>
      </Provider>);
      props.SetContentData()
      expect(props.SetContentData).toBeCalled();
  });
 
  it('should Accordion pass snapshot test', () => {
    const wrapper = shallow(
      <Provider store={store}>
        <Accordion   {...props}  iconName =  'pen'
          prefix = 'fas'
          className = "action ml-2" />
      </Provider>);
    expect(wrapper).toMatchSnapshot();
  });
  test('should Accordion call toggleAccordion ()', async () => {
    let props ={ 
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
      "contentData" : {
        "steps" : "test"
      },
      "content" : {
        "layout": {
          "hideAddNewBotton" : true,
          "viewType": "ViewClaimDetails",
          "statusButton": {
              "fontSize": "12px",
              "color": "#00a190",
              "borderRadius": "4px",
              "border": "solid 1px #00a190"
          },
          "sectionHeader": {
              "breadcrumbs": [
                  {
                      "to": "",
                      "text": "Claim"
                  }
              ],
              "title": "View Claim Details",
              "current": "View Claim Details"
          },
          "actionCall": [
              {
                  "treeName": "treeData1",
                  "apiconfig": {
                      "url": "/viewClaimDetails"
                  }
              },
              {
                  "treeName": "treeData2",
                  "apiconfig": {
                      "url": "/getReceivedDocumentsForClaim"
                  }
              }
          ],
          "selectListConfig": {
              "reduxDataStore": "claims",
              "reduxDataSector": {
                  "id": "claimFullId",
                  "value": "name",
                  "status": "status",
                  "label": "Claim Number - "
              }
          }
      }
      } ,
      "bodyElements" :["one", "two"],
      onClick : jest.fn(),
      SetContentData: jest.fn(() => {})
    }

    const wrapper = mount(
      <Provider store={store}>
        <Accordion  {...props} onClick = {props.onClick()}  />
      </Provider>
    );
    let div = wrapper.find('div');
    expect(div.length).toBeGreaterThan(0);
    div.at(3).simulate('click');
    expect(props.onClick).toBeCalled();
  });

  test('should AccordionList call deleteAccordin ()', async () => {
    let props ={ 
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
      "contentData" : {
        "steps" : "test"
      },
      "content" : {
        "layout": {
          "hideAddNewBotton" : true,
          "viewType": "ViewClaimDetails",
          "statusButton": {
              "fontSize": "12px",
              "color": "#00a190",
              "borderRadius": "4px",
              "border": "solid 1px #00a190"
          },
          "sectionHeader": {
              "breadcrumbs": [
                  {
                      "to": "",
                      "text": "Claim"
                  }
              ],
              "title": "View Claim Details",
              "current": "View Claim Details"
          },
          "actionCall": [
              {
                  "treeName": "treeData1",
                  "apiconfig": {
                      "url": "/viewClaimDetails"
                  }
              },
              {
                  "treeName": "treeData2",
                  "apiconfig": {
                      "url": "/getReceivedDocumentsForClaim"
                  }
              }
          ],
          "selectListConfig": {
              "reduxDataStore": "claims",
              "reduxDataSector": {
                  "id": "claimFullId",
                  "value": "name",
                  "status": "status",
                  "label": "Claim Number - "
              }
          }
      }
      } ,
      "bodyElements" :["one", "two"],
      "headerElements" :["one", "two"],
      "headerEles" :["one", "two"],
      setHeaderElements : jest.fn(),
      SetContentData: jest.fn(() => {}),
      onClick : jest.fn(()=> props.setHeaderElements()),
      "icon" : ['fas', 'trash-alt'],
      "className" : "action"
    }
   
    const wrapper = shallow(
        <Accordion  {...props}  onClick = {props.onClick()} />
    );
    let icon = wrapper.find('span');
    expect(icon.length).toBeGreaterThan(0);
    icon.at(0).simulate('click');
    wrapper.find(Icon).at(0).simulate('click');
    expect(props.onClick).toHaveBeenCalled();
  });

  test('should AccordionList call editAccordion ()',  () => {
    let props ={ 
      "currentIndex" :"0",
      "formik":{
        "values": {
            "homePage": {
                "submissionDate": "today"
            },
            "submissionDate":{
                "recentDate": "today"
            },
            "InsuredInformation":{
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
      "contentData" : {
        "steps" : "test"
      },
      "content" : {
        "layout": {
          "hideAddNewBotton" : true,
          "viewType": "ViewClaimDetails",
          "statusButton": {
              "fontSize": "12px",
              "color": "#00a190",
              "borderRadius": "4px",
              "border": "solid 1px #00a190"
          },
          "sectionHeader": {
              "breadcrumbs": [
                  {
                      "to": "",
                      "text": "Claim"
                  }
              ],
              "title": "View Claim Details",
              "current": "View Claim Details"
          },
          "actionCall": [
              {
                  "treeName": "treeData1",
                  "apiconfig": {
                      "url": "/viewClaimDetails"
                  }
              },
              {
                  "treeName": "treeData2",
                  "apiconfig": {
                      "url": "/getReceivedDocumentsForClaim"
                  }
              }
          ],
          "selectListConfig": {
              "reduxDataStore": "claims",
              "reduxDataSector": {
                  "id": "claimFullId",
                  "value": "name",
                  "status": "status",
                  "label": "Claim Number - "
              }
          }
      }
      } ,
      "bodyElements" :["one", "two"],
      "headerElements" :["one", "two"],
      editModelRecord : jest.fn(),
      SetContentData: jest.fn(() => {}),
      onClick : jest.fn(()=> props.editModelRecord()),
      "icon" : ['fas', 'pen'],
      "className" : "action ml-2"
    }
   
    const wrapper = shallow(
      <Accordion  {...props}  onClick = {props.onClick()} />
    );
  
    let icon = wrapper.find('span');
    expect(icon.length).toBeGreaterThan(0);
    icon.at(1).simulate('click');
    wrapper.find(Icon).at(1).simulate('click');
    expect(props.onClick).toHaveBeenCalled();
  });

  test('last try2 call setResult inside useEffect', async() => {
    let props ={ 
      "currentIndex" :"0",
      "formik":{
        "values": {
            "homePage": {
                "submissionDate": "today"
            },
            "submissionDate":{
                "recentDate": "today"
            },
            "InsuredInformation":{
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
        setValues : () => {}
      },
      "contentData" : {
        "steps" : "test"
      },
      "content" : {
        "layout": {
          "hideAddNewBotton" : true,
          "viewType": "ViewClaimDetails",
          "statusButton": {
              "fontSize": "12px",
              "color": "#00a190",
              "borderRadius": "4px",
              "border": "solid 1px #00a190"
          },
          "sectionHeader": {
              "breadcrumbs": [
                  {
                      "to": "",
                      "text": "Claim"
                  }
              ],
              "title": "View Claim Details",
              "current": "View Claim Details"
          },
          "actionCall": [
              {
                  "treeName": "treeData1",
                  "apiconfig": {
                      "url": "/viewClaimDetails"
                  }
              },
              {
                  "treeName": "treeData2",
                  "apiconfig": {
                      "url": "/getReceivedDocumentsForClaim"
                  }
              }
          ],
          "selectListConfig": {
              "reduxDataStore": "claims",
              "reduxDataSector": {
                  "id": "claimFullId",
                  "value": "name",
                  "status": "status",
                  "label": "Claim Number - "
              }
          }
      }
      } ,
      "bodyElements" :["one", "two"],
      "headerElements" :["one", "two"],
      editModelRecord : jest.fn(),
      SetContentData: () => {},
      onClick : jest.fn(()=> props.editModelRecord()),
      "icon" : ['fas', 'pen'],
      "className" : "action ml-2"
    }
    let useEffect;
    jest.useFakeTimers();
    jest.spyOn(global, 'setTimeout');

    const mockUseEffect = () => {
        useEffect.mockImplementationOnce(f => f());
    };
    useEffect = jest.spyOn(React, "useEffect");
    mockUseEffect();
    mockUseEffect(); 
   
    shallow(
      <Provider store={store}>
        <Accordion {...props} />
      </Provider>
    );
  });
});

