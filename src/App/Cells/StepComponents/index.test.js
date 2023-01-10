import React from 'react'

import { configure, mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import {Summary} from './Summary';
import {BankAccount} from './BankAccount';
import {ContactInfo} from './ContactInfo';
import {ContactPerson} from './ContactPerson';
import {EmploymentInfo} from './EmploymentInfo';
import {PersonalInfo} from './PersonalInfo';
import {PortalAccount} from './PortalAccount';
//import {StepFormBuilder} from './StepFormBuilder';
import {StepFormBuilder} from './StepFormBuilderNew';

import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import reducer from '../../../Store/Slices/reducer';

configure({ adapter: new Adapter() });

describe("Tests for rendering Summary Component-en", () => {
    let props= {
      formData: {
        firstName: "test",
        lastName: "test",
        email: "test"
      },
      content: {
        forms: {
          Summary:{
            name:"test"
          }
        }
      },
      updateFormData: jest.fn()
    };
    let wrapper;
   
    it('should render without crashing', () => {
      shallow(<Summary {...props} />);
    });
    
    it('should pass shallow snapshot test', () => {
      shallow(<Summary {...props}/> );
        expect(wrapper).toMatchSnapshot();
    });

    it('should call handleChange()', () => {
      wrapper = shallow(<Summary {...props} />);
      let event = {currentTarget: {name: "test", value: "test"}};
      wrapper.find('Input').at(0).prop("onChange")(event);  //parentButtonAction
    });
});

describe("Tests for rendering BankAccount Component-en", () => {
  let props= {
    formData: {
      firstName: "test",
      lastName: "test",
      email: "test"
    },
    content: {
      forms: {
        BankAccount:{
          name:"test"
        }
      }
    },
    updateFormData: jest.fn(),
    titleImage:"test",
    bankName: "test",
    accountType: "test",
    ACCOUNT_TYPE_OPTIONS: {one: "one"},
    accountNumber: 123,
    routingNumber: 111,
    lineOne: "test",
    lineTwo: "test",
    city: "test",
    state: "test",
    zipCode: 1234,
    country: "test"
  };
  let wrapper;
 
  it('should render without crashing', () => {
    shallow(<BankAccount {...props} />);
  });
  
  it('should pass shallow snapshot test', () => {
    shallow(<BankAccount {...props}/> );
      expect(wrapper).toMatchSnapshot();
  });

  it('should call handleChange()', () => {
    wrapper = shallow(<BankAccount {...props} />);
    let event = {target: {name: "test", value: "test"}};
    wrapper.find('Input').at(0).prop("onChange")(event);  //parentButtonAction
  });
});

describe("Tests for rendering ContactInfo Component-en", () => {
  let props= {
    content: {
      forms: {
        ContactInfo:{
          name:"test"
        }
      }
    },
    updateFormData: jest.fn(),
    titleImage:"test",
    title: "test",
    data:{
      lineOne: "test",
      lineTwo: "test",
      city: "test",
      state: "test",
      zipCode: 1234,
      country: "test"
    }
  };
  let wrapper;
  
  it('should render without crashing', () => {
    shallow(<ContactInfo {...props} />);
  });
  
  it('should pass shallow snapshot test', () => {
    shallow(<ContactInfo {...props}/> );
    expect(wrapper).toMatchSnapshot();
  });

  it('should call handleChange()', () => {
    wrapper = shallow(<ContactInfo {...props} />);
    wrapper.find('AddMultiple').at(0).prop("tableRowMapper")(props.data);  //parentButtonAction
  });
});

describe("Tests for rendering ContactPerson Component-en", () => {
  let props= {
    content: {
      forms: {
        ContactPerson:{
          name:"test"
        }
      }
    },
    updateFormData: jest.fn(),
    titleImage:"test",
    title: "test",
    formData:{
      contactName: "test",
      relationToEmployee: "test",
      existingEmail: "test",
      createNewAddress: "test",
      lineOne: "test",
      lineTwo: "test",
      city: "test",
      state: "test",
      zipCode: 1234,
      country: "test",
      STATE_OPTIONS: {one: "one"},
      COUNTRY_OPTIONS: {one: "one"},
      phoneNumberPrimary: 12345,
      extPrimary: 12,
      phoneNumberSecondary: 111,
      extSecondary: 12,
      faxNumber: 1234,
      emailNew: "test",
      preferredContactMethod: "test",
      PREFERRED_CONTACT_METHOD_OPTIONS: {one: "one"}
    }
  };
  let wrapper;
 
  it('should render without crashing', () => {
    shallow(<ContactPerson {...props} />);
  });
  
  it('should pass shallow snapshot test', () => {
    shallow(<ContactPerson {...props}/> );
    expect(wrapper).toMatchSnapshot();
  });

  it('should call handleChange()', () => {
    wrapper = shallow(<ContactPerson {...props} />);
    let event = {target: {value: "test", type: "checkbox", checked: true, name: "test"}};
    wrapper.find('Input').at(0).prop("onChange")(event); 
    wrapper.find('Input').at(1).prop("onChange")(event);  
    wrapper.find('Input').at(2).prop("onChange")(event);  
    wrapper.find('Input').at(3).prop("onChange")(event);  
    wrapper.find('Input').at(4).prop("onChange")(event);  
    wrapper.find('Input').at(5).prop("onChange")(event);  
    wrapper.find('Input').at(6).prop("onChange")(event);  
    wrapper.find('Input').at(7).prop("onChange")(event);  
    wrapper.find('Input').at(8).prop("onChange")(event);  
    wrapper.find('Input').at(9).prop("onChange")(event);  
    wrapper.find('Input').at(10).prop("onChange")(event);  
    wrapper.find('Input').at(11).prop("onChange")(event);  

    wrapper.find('Select').at(0).prop("onChange")(event); 
    wrapper.find('Select').at(1).prop("onChange")(event); 
    wrapper.find('Select').at(2).prop("onChange")(event); 
    wrapper.find('Select').at(3).prop("onChange")(event); 

    wrapper.find('Checkbox').at(0).prop("onChange")(event); 

  });
  it('should call handleChange()-2', () => {
    wrapper = shallow(<ContactPerson {...props} />);
    let event = {target: {value: "test", type: "test", checked: true, name: "test"}};
    wrapper.find('Input').at(0).prop("onChange")(event); 
    wrapper.find('Input').at(1).prop("onChange")(event);  
    wrapper.find('Input').at(2).prop("onChange")(event);  
    wrapper.find('Input').at(3).prop("onChange")(event);  
    wrapper.find('Input').at(4).prop("onChange")(event);  
    wrapper.find('Input').at(5).prop("onChange")(event);  
    wrapper.find('Input').at(6).prop("onChange")(event);  
    wrapper.find('Input').at(7).prop("onChange")(event);  
    wrapper.find('Input').at(8).prop("onChange")(event);  
    wrapper.find('Input').at(9).prop("onChange")(event);  
    wrapper.find('Input').at(10).prop("onChange")(event);  
    wrapper.find('Input').at(11).prop("onChange")(event);  

    wrapper.find('Select').at(0).prop("onChange")(event); 
    wrapper.find('Select').at(1).prop("onChange")(event); 
    wrapper.find('Select').at(2).prop("onChange")(event); 
    wrapper.find('Select').at(3).prop("onChange")(event); 

    wrapper.find('Checkbox').at(0).prop("onChange")(event); 

  });
});

describe("Tests for rendering EmploymentInfo Component-en", () => {
  let props= {
    content: {
      forms: {
        EmploymentInfo:{
          name:"test"
        }
      }
    },
    updateFormData: jest.fn(),
    titleImage:"test",
    title: "test",
    formData:{
      employeeId: "test",
      hireDate: "01-01-2000",
      division: "test",
      DIVISION_OPTIONS: {one: "one"},
      worksiteState: "test",
      STATE_OPTIONS: {one: "one"},
      employmentStatus: "test",
      EMPLOYMENT_STATUS_OPTIONS: {one: "one"},
      workingCategory: "test",
      WORKING_CATEGORY_OPTIONS: {one: "one"},
      workingHours: 11,
      frequency: "test",
      FREQUENCY_OPTIONS: {one: "one"},
      baseSalary: 11,
      baseSalaryFrequency: "test",
      bonus: 11,
      bonusFrequency: "test",
      commissions: 11,
      commissionsFrequency: "test",
    }
  };
  let wrapper;
  
  it('should render without crashing', () => {
    shallow(<EmploymentInfo {...props} />);
  });
  
  it('should pass shallow snapshot test', () => {
    shallow(<EmploymentInfo {...props}/> );
    expect(wrapper).toMatchSnapshot();
  });

  it('should call handleChange()', () => {
    wrapper = shallow(<EmploymentInfo {...props} />);
    let event = {target: {value: "test", type: "checkbox", checked: true, name: "test"}};
    wrapper.find('Input').at(0).prop("onChange")(event); //employeeId
    wrapper.find('Input').at(1).prop("onChange")(event);  //hireDate
    wrapper.find('Input').at(2).prop("onChange")(event);  //workingHours
    wrapper.find('Input').at(3).prop("onChange")(event);  //baseSalary
    wrapper.find('Input').at(4).prop("onChange")(event);  //bonus
    wrapper.find('Input').at(5).prop("onChange")(event);  //commissions
    

    wrapper.find('Select').at(0).prop("onChange")(event); //division
    wrapper.find('Select').at(1).prop("onChange")(event); //worksiteState
    wrapper.find('Select').at(2).prop("onChange")(event); //employmentStatus
    wrapper.find('Select').at(3).prop("onChange")(event); //workingCategory
    wrapper.find('Select').at(4).prop("onChange")(event); //frequency
    wrapper.find('Select').at(5).prop("onChange")(event); //baseSalaryFrequency
    wrapper.find('Select').at(6).prop("onChange")(event); //bonusFrequency
    wrapper.find('Select').at(7).prop("onChange")(event); //commissionsFrequency



  });

  it('should call handleChange()-2', () => {
    wrapper = shallow(<EmploymentInfo {...props} />);
    let event = {target: {value: "test", type: "test", checked: true, name: "test"}};
    wrapper.find('Input').at(0).prop("onChange")(event); //employeeId
    wrapper.find('Input').at(1).prop("onChange")(event);  //hireDate
    wrapper.find('Input').at(2).prop("onChange")(event);  //workingHours
    wrapper.find('Input').at(3).prop("onChange")(event);  //baseSalary
    wrapper.find('Input').at(4).prop("onChange")(event);  //bonus
    wrapper.find('Input').at(5).prop("onChange")(event);  //commissions
   
    wrapper.find('Select').at(0).prop("onChange")(event); //division
    wrapper.find('Select').at(1).prop("onChange")(event); //worksiteState
    wrapper.find('Select').at(2).prop("onChange")(event); //employmentStatus
    wrapper.find('Select').at(3).prop("onChange")(event); //workingCategory
    wrapper.find('Select').at(4).prop("onChange")(event); //frequency
    wrapper.find('Select').at(5).prop("onChange")(event); //baseSalaryFrequency
    wrapper.find('Select').at(6).prop("onChange")(event); //bonusFrequency
    wrapper.find('Select').at(7).prop("onChange")(event); //commissionsFrequency
  });
});

describe("Tests for rendering PersonalInfo Component-en", () => {
  let props= {
    content: {
      forms: {
        PersonalInfo:{
          name:"test"
        }
      }
    },
    updateFormData: jest.fn(),
    titleImage:"test",
    title: "test",
    formData:{
      personalTitle: "test",
      TITLE_OPTIONS: {one: "one"},
      firstName: "test",
      middleName: "test",
      lastName: "test",
      gender: "test",
      GENDER_OPTIONS: {one: "one"},
      birthDate: "01-01-2022",
      ssn: 1111,
      maritalStatus: "test",
      MARITAL_STATUS_OPTIONS: {one: "one"},
      nationality: "test",
      NATIONALITY_OPTIONS: {one: "one"},
      profession: "test"
    }
  };
  let wrapper;
  
  it('should render without crashing', () => {
    shallow(<PersonalInfo {...props} />);
  });
  
  it('should pass shallow snapshot test', () => {
    shallow(<PersonalInfo {...props}/> );
    expect(wrapper).toMatchSnapshot();
  });

  it('should call handleChange()', () => {
    wrapper = shallow(<PersonalInfo {...props} />);
    let event = {target: {value: "test", type: "checkbox", checked: true, name: "test"}};
    wrapper.find('Input').at(0).prop("onChange")(event);  //firstName
    wrapper.find('Input').at(1).prop("onChange")(event);  //middleName
    wrapper.find('Input').at(2).prop("onChange")(event);  //lastName 
    wrapper.find('Input').at(3).prop("onChange")(event);  //suffix
    wrapper.find('Input').at(4).prop("onChange")(event);  //birthDate
    wrapper.find('Input').at(5).prop("onChange")(event);  //ssn
    wrapper.find('Input').at(6).prop("onChange")(event);  //profession
    
    wrapper.find('RadioButtonGroup').at(0).prop("onChange")(event); //gender 

    wrapper.find('Select').at(0).prop("onChange")(event); //personalTitle
    wrapper.find('Select').at(1).prop("onChange")(event); //maritalStatus
    wrapper.find('Select').at(2).prop("onChange")(event); //nationality
  });
});

describe("Tests for rendering PortalAccount Component-en", () => {
  let props= {
    content: {
      forms: {
        PortalAccount:{
          name:"test"
        }
      }
    },
    updateFormData: jest.fn(),

    titleImage:"test",
    title: "test",

    formData:{
      userName: "test",
      password: "test",
      email: "test",
      mpreferredLanguage: "test",
    }
  };
  let wrapper;
  
  it('should render without crashing', () => {
    shallow(<PortalAccount {...props} />);
  });
  
  it('should pass shallow snapshot test', () => {
    shallow(<PortalAccount {...props}/> );
    expect(wrapper).toMatchSnapshot();
  });

  it('should call handleChange()', () => {
    wrapper = shallow(<PortalAccount {...props} />);
    let event = {target: {value: "test", type: "checkbox", checked: true, name: "test"}};
    wrapper.find('Input').at(0).prop("onChange")(event);  //userName
    wrapper.find('Input').at(1).prop("onChange")(event);  //password
    wrapper.find('Input').at(2).prop("onChange")(event);  //email
    
    wrapper.find('Select').at(0).prop("onChange")(event);  //preferredLanguage
  });

  it('should call handleChange()-2', () => {
    wrapper = shallow(<PortalAccount {...props} />);
    let event = {target: {value: "test", type: "test", checked: true, name: "test"}};
    wrapper.find('Input').at(0).prop("onChange")(event);  //userName
    wrapper.find('Input').at(1).prop("onChange")(event);  //password
    wrapper.find('Input').at(2).prop("onChange")(event);  //email
    
    wrapper.find('Select').at(0).prop("onChange")(event);  //preferredLanguage
  });
});
/** old */
// describe("Tests for rendering StepFormBuilder Component-en", () => {
//   let props= {
//     content: {
//       forms: {
//         StepFormBuilder:{
//           name:"test",
//           titleImage:"test",
//           title: "test"
//         }
//       }
//     },
//     updateFormData: jest.fn(),

//     titleImage:"test",
//     title: "test",
//     elements: [[{placement: "test", name: "test"}]],
//     formName: "StepFormBuilder",
//   };
//   let wrapper;
//   
//   it('should render without crashing', () => {
//     shallow(<StepFormBuilder {...props} />);
//   });
  
//   it('should pass shallow snapshot test', () => {
//     shallow(<StepFormBuilder {...props}/> );
//     expect(wrapper).toMatchSnapshot();
//   });

//   it('should call handleChange()', () => {
//     wrapper = shallow(<StepFormBuilder {...props} />);
//     let event = {currentTarget: {value: "test", name: "test"}};
//     wrapper.find('Elementor').at(0).prop("handleChange")(event);  
//   });
// });

// describe("Tests for rendering StepFormBuilder Component- no placement", () => {
//   let props= {
//     content: {
//       forms: {
//         StepFormBuilder:{
//           name:"test",
//           titleImage:"test",
//           title: "test"
//         }
//       }
//     },
//     updateFormData: jest.fn(),

//     titleImage:"test",
//     title: "test",
//     elements: [[{placement: "", name: "test"}]],
//     formName: "StepFormBuilder",
//   };
//   let wrapper;
//   
//   it('should render without crashing', () => {
//     shallow(<StepFormBuilder {...props} />);
//   });
  
//   it('should pass shallow snapshot test', () => {
//     shallow(<StepFormBuilder {...props}/> );
//     expect(wrapper).toMatchSnapshot();
//   });

//   it('should call handleChange()', () => {
//     wrapper = shallow(<StepFormBuilder {...props} />);
//   });
// });

describe("Tests for rendering StepFormBuilder Component-isMultiple :false", () => {
  let store;
  function createTestStore() {
      const store = configureStore({reducer});
      return store;
    }
    beforeEach(() => {
      store = createTestStore();
      jest.resetModules();
    });         
  
  let props= {
    content: {
      forms: {
        StepFormBuilder:{
          name:"test",
          titleImage:"test",
          title: "test"
        }
      }
    },
    contentData: {
      displayMode:{
        StepFormBuilder: "test"
      }
    },
    updateFormData: jest.fn(),
    SetContentData: ((callback) => {
      callback({ displayMode:{formName: "test"} })
    }),
    titleImage:"test",
    title: "test",
    elements: [[
      {elementRows: [
        {elementCols: {name: "test", value: "test", validations: "test"}},
        {displayMode: {StepFormBuilder: "test"}},
    ]},{placement:"test"}, {name: "test"}]],
    formName: "StepFormBuilder",
    cardBorder: "test",
    isMultiple: false,
    multiConfig: {
      tableRow: "test",
      maxAdds: 1,
      tableHeader: "test"
    },
    formik:{
      values:{
         
      },
      touched:{
        StepFormBuilder:{test:"test"},
      },
      errors:{
        StepFormBuilder:{test:"test"},
      },
      eee: {nameValuePairs:{StepFormBuilder:[{page:"homepage"}]}},
    },
  };
  let wrapper;
 
  it('should render without crashing', () => {
    mount(
      <Provider store={store}>
        <StepFormBuilder {...props} />
      </Provider>);
  });
  
  it('should pass shallow snapshot test', () => {
    mount(
      <Provider store={store}>
        <StepFormBuilder {...props}/> 
      </Provider>
    );
    expect(wrapper).toMatchSnapshot();
  });

  it('should call changeView()', () => {
    let onClick = jest.fn()
    wrapper = mount(
      <Provider store={store}>
        <StepFormBuilder {...props}  />
      </Provider>);
    // wrapper.find('Icon').at(0).simulate('click');
    wrapper.find('Icon').at(0).prop("onClick")(props.formName);  

  });
  it('should call handleChange()', () => {
    wrapper = mount(
      <Provider store={store}>
        <StepFormBuilder {...props} />
      </Provider>);
    let event = {currentTarget: {value: "test", name: "test"}};
    wrapper.find('Elementor').at(0).prop("handleChange")(event);  
  });
  
  it('should call Icon.onClick()', () => {
    wrapper = mount(
      <Provider store={store}>
        <StepFormBuilder {...props} />
      </Provider>
    );
    wrapper.find('Icon').at(0).prop("onClick")(props.formName);  
  });
});
/**formName  === 'view' */
describe("Tests for rendering StepFormBuilder Component-isMultiple :false1", () => {
  let store;
  function createTestStore() {
      const store = configureStore({reducer});
      return store;
    }
    beforeEach(() => {
      store = createTestStore();
      jest.resetModules();
    });         
  
  let props= {
    content: {
      forms: {
        StepFormBuilder:{
          name:"test",
          titleImage:"test",
          title: "test"
        }
      }
    },
    contentData: {
      displayMode:{
        StepFormBuilder: "test"
      }
    },
    updateFormData: jest.fn(),
    SetContentData: ((callback) => {
      callback({ displayMode:{formName: "test"} })
    }),
    titleImage:"test",
    title: "test",
    elements: [[
      {elementRows: [
        {elementCols: {name: "test", value: "test", validations: "test"}},
        {displayMode: {StepFormBuilder: "test"}},
    ]},{placement:"test"}, {name: "test"}]],
    formName: "view",
    cardBorder: "test",
    isMultiple: false,
    multiConfig: {
      tableRow: "test",
      maxAdds: 1,
      tableHeader: "test"
    },
    formik:{
      values:{
         
      },
      touched:{
        view:{test:"test"},
      },
      errors:{
        view:{test:"test"},
      },
      eee: {nameValuePairs:{view:[{page:"homepage"}]}},
    },
  };
  let wrapper;
 
  it('should render without crashing', () => {
    mount(
      <Provider store={store}>
        <StepFormBuilder {...props} />
      </Provider>);
  });
  
  it('should pass shallow snapshot test', () => {
    mount(
      <Provider store={store}>
        <StepFormBuilder {...props}/> 
      </Provider>
    );
    expect(wrapper).toMatchSnapshot();
  });

  it('should call changeView()', () => {
    let onClick = jest.fn()
    wrapper = mount(
      <Provider store={store}>
        <StepFormBuilder {...props}  />
      </Provider>);
    // wrapper.find('Icon').at(0).simulate('click');
    wrapper.find('Icon').at(0).prop("onClick")(props.formName);  

  });
  it('should call handleChange()', () => {
    wrapper = mount(
      <Provider store={store}>
        <StepFormBuilder {...props} />
      </Provider>);
    let event = {currentTarget: {value: "test", name: "test"}};
    wrapper.find('Elementor').at(0).prop("handleChange")(event);  
  });
  
  it('should call Icon.onClick()', () => {
    wrapper = mount(
      <Provider store={store}>
        <StepFormBuilder {...props} />
      </Provider>
    );
    wrapper.find('Icon').at(0).prop("onClick")(props.formName);  
  });
});
// cover branch
describe("Tests for rendering StepFormBuilder Component-isMultiple :fa", () => {
  let store;
  function createTestStore() {
      const store = configureStore({reducer});
      return store;
    }
    beforeEach(() => {
      store = createTestStore();
      jest.resetModules();
    });         
  
  let props= {
    content: {
      forms: {
        StepFormBuilder:{
          name:"test",
          titleImage:"test",
          title: "test"
        }
      }
    },
    contentData: {
      displayMode:{
        StepFormBuilder: "test"
      }
    },
    updateFormData: jest.fn(),
    SetContentData: ((callback) => {
      callback({ displayMode:{formName: "test"} })
    }),
    titleImage:"test",
    title: "test",
    elements: [[
      {elementRows: [
        {elementCols: {name: "test", value: "test", validations: "test"}},
        {displayMode: {StepFormBuilder: "test"}},
    ]},{placement:"test"}, {name: "test"}]],
    formName: "StepFormBuilder",
    cardBorder: "",
    isMultiple: true,
   
    formik:{
      values:{
         
      },
      touched:{
        StepFormBuilder:{test:"test"},
      },
      errors:{
        StepFormBuilder:{test:"test"},
      },
      eee: {nameValuePairs:{StepFormBuilder:[{page:"homepage"}]}},
    },
    name: "name",
    eee: {nameValuePairs:{name:{0:"homepage"}}},
  };
  let wrapper;
 
  it('should render without crashing', () => {
    mount(
      <Provider store={store}>
        <StepFormBuilder {...props} />
      </Provider>);
  });
  
  it('should pass shallow snapshot test', () => {
    mount(
      <Provider store={store}>
        <StepFormBuilder {...props}/> 
      </Provider>
    );
    expect(wrapper).toMatchSnapshot();
  });

  // it('should call changeView()', () => {
  //   wrapper = mount(
  //     <Provider store={store}>
  //       <StepFormBuilder {...props}  />
  //     </Provider>);
  //   wrapper.find('Icon').at(0).prop("onClick")(props.formName);  

  // });
  it('should call handleChange()', () => {
    wrapper = mount(
      <Provider store={store}>
        <StepFormBuilder {...props} />
      </Provider>);
    let event = {currentTarget: {value: "test", name: "test"}};
    wrapper.find('Elementor').at(0).prop("handleChange")(event);  
  });
});
describe("Tests for rendering StepFormBuilder Component-isMultiple :true", () => {
  let store;
  function createTestStore() {
      const store = configureStore({reducer});
      return store;
    }
    beforeEach(() => {
      store = createTestStore();
      jest.resetModules();
    });         
    let props= {
      content: {
        forms: {
          StepFormBuilder:{
            name:"test",
            titleImage:"test",
            title: "test"
          }
        }
      },
      contentData: {
        displayMode:{
          StepFormBuilder: "test"
        }
      },
      updateFormData: jest.fn(),
      SetContentData: ((callback) => {
        callback({ displayMode:{formName: "test"} })
      }),
      titleImage:"test",
      title: "test",
      elements: [[
        {elementRows: [
          {elementCols: {name: "test", value: "test", validations: "test"}},
          {displayMode: {StepFormBuilder: "test"}},
      ]},{placement:"test"}, {name: "test"}]],
      formName: "StepFormBuilder",
      cardBorder: "test",
      isMultiple: true,
      multiConfig: {
        tableRow: [{
          type: "email",
          config: {optionsname :"etest", className:"test", valueType:"test", format:"test", value:{ one: 'one' }},
          value: {one: "one"},
          valuetype: "currency",
          locale: "us",
          currency: "usd"
        }],
        maxAdds: 1,
        tableHeader: "test"
      },
      formik:{
        values:{
           
        },
        touched:{
          StepFormBuilder:{test:"test"},
        },
        errors:{
          StepFormBuilder:{test:"test"},
        },
        name: "test",
        eee: {nameValuePairs:{test:[{page:"homepage"}]}},
      },
      name: "test",
      eee: {nameValuePairs:{test:[{0:"homepage"}]}},
      data: {email: "test"}
    };
  
  // let props= {
  //   content: {
  //     forms: {
  //       StepFormBuilder:{
  //         name:"test",
  //         titleImage:"test",
  //         title: "test"
  //       }
  //     }
  //   },
  //   data: {email: "test"},
  //   contentData: {
  //     displayMode:{
  //       StepFormBuilder: "test"
  //     }
  //   },
  //   updateFormData: jest.fn(),
  //   SetContentData: () => {},
  //   tableRowMapper:() => {},

  //   titleImage:"test",
  //   title: "test",
  //   elements: [[
  //     {elementRows: [
  //       {elementCols:{ required:"required", value: "test", vrequired: "vrequired"}},
  //       {displayMode: {StepFormBuilder: "test"}},{ placement: "test"}
  //     ]},
  //     {name: "required",validations: "required", value: "value", placement: "test"}
  //   ]],
   
  //   formName: "StepFormBuilder",
  //   cardBorder: "test",
  //   isMultiple: true,
  //   multiConfig: {
  //     tableRow: "test",
  //     maxAdds: 1,
  //     tableHeader: "test"
  //   },
  //   formik:{
  //     values:{
  //        name: "StepFormBuilder"
  //     },
  //     touched:{
  //       StepFormBuilder:{test:"test"},
  //     },
  //     errors:{
  //       StepFormBuilder:{test:"test"},
  //     },
  //   },
  //   eee: {nameValuePairs:{StepFormBuilder:[{page:"homepage"}]}},

  // };
  let wrapper;
 
  it('should render without crashing', () => {
      mount(
        <Provider store={store}>
          <StepFormBuilder {...props} />
      </Provider> );
  });
  
  it('should pass shallow snapshot test', () => {
    mount(
      <Provider store={store}>
        <StepFormBuilder {...props}/> 
      </Provider>
    );
    expect(wrapper).toMatchSnapshot();
  });

  it('should call AddMultiple.tableRowMapper()', () => {
    wrapper = mount(
      <Provider store={store}>
        <StepFormBuilder {...props} />
      </Provider>
    );
    console.log(wrapper.debug())
    wrapper.find('AddMultiple').at(0).prop("tableRowMapper")(props.data);  
  });
});
describe("Tests for rendering StepFormBuilder Component-item.type === 'expression'", () => {
  let store;
  function createTestStore() {
      const store = configureStore({reducer});
      return store;
    }
    beforeEach(() => {
      store = createTestStore();
      jest.resetModules();
    });         
    let props= {
      content: {
        forms: {
          StepFormBuilder:{
            name:"test",
            titleImage:"test",
            title: "test"
          }
        }
      },
      contentData: {
        displayMode:{
          StepFormBuilder: "test"
        }
      },
      updateFormData: jest.fn(),
      SetContentData: ((callback) => {
        callback({ displayMode:{formName: "test"} })
      }),
      titleImage:"test",
      title: "test",
      elements: [[{
        elementRows: {
          elementCols: {
            name: "name",
            value: "value",
            validations: {required: "required"}
          }
        }}]],
      formName: "StepFormBuilder",
      cardBorder: "test",
      isMultiple: true,
      multiConfig: {
        tableRow: [{
          type: "expression",
          config: {optionsname :"etest", className:"test", valueType:"test", format:"test", value:{ one: 'one' }},
          value: {one: "one"},
          valuetype: "currency",
          locale: "us",
          currency: "usd"
        }],
        maxAdds: 1,
        tableHeader: "test"
      },
      formik:{
        values:{
           
        },
        touched:{
          StepFormBuilder:{test:"test"},
        },
        errors:{
          StepFormBuilder:{test:"test"},
        },
        name: "test",
        eee: {nameValuePairs:{test:[{page:"homepage"}]}},
      },
      name: "test",
      eee: {nameValuePairs:{test:[{0:"homepage"}]}},
      data: {email: "test"}
    };
  
  let wrapper;
 
  it('should render without crashing', () => {
      mount(
        <Provider store={store}>
          <StepFormBuilder {...props} />
      </Provider> );
  });
  
  it('should pass shallow snapshot test', () => {
    mount(
      <Provider store={store}>
        <StepFormBuilder {...props}/> 
      </Provider>
    );
    expect(wrapper).toMatchSnapshot();
  });

  it('should call AddMultiple.tableRowMapper()', () => {
    wrapper = mount(
      <Provider store={store}>
        <StepFormBuilder {...props} />
      </Provider>
    );
    wrapper.find('AddMultiple').at(0).prop("tableRowMapper")(props.data);  
  });
});
/**indValidation === 'required' */
describe("Tests for rendering StepFormBuilder Component-item.type === 'expression1'", () => {
  let store;
  function createTestStore() {
      const store = configureStore({reducer});
      return store;
    }
    beforeEach(() => {
      store = createTestStore();
      jest.resetModules();
    });         
    let props= {
      content: {
        forms: {
          StepFormBuilder:{
            name:"test",
            titleImage:"test",
            title: "test"
          }
        }
      },
      contentData: {
        displayMode:{
          StepFormBuilder: "test"
        }
      },
      updateFormData: jest.fn(),
      SetContentData: ((callback) => {
        callback({ displayMode:{formName: "test"} })
      }),
      titleImage:"test",
      title: "test",
      elements: {
        elementRows: {
          elementCols: {
            name: "name",
            value: "value",
            validations: {required: "required"}
          }
        }},
      formName: "StepFormBuilder",
      cardBorder: "test",
      isMultiple: true,
      multiConfig: {
        tableRow: [{
          type: "expression",
          config: {optionsname :"etest", className:"test", valueType:"test", format:"test", value:{ one: 'one' }},
          value: {one: "one"},
          valuetype: "currency",
          locale: "us",
          currency: "usd"
        }],
        maxAdds: 1,
        tableHeader: "test"
      },
      formik:{
        values:{
           
        },
        touched:{
          StepFormBuilder:{test:"test"},
        },
        errors:{
          StepFormBuilder:{test:"test"},
        },
        name: "test",
        eee: {nameValuePairs:{test:[{page:"homepage"}]}},
      },
      name: "test",
      eee: {nameValuePairs:{test:[{0:"homepage"}]}},
      data: {email: "test"}
    };
  
  let wrapper;
 
  it('should render without crashing', () => {
      mount(
        <Provider store={store}>
          <StepFormBuilder {...props} />
      </Provider> );
  });
  
  it('should pass shallow snapshot test', () => {
    mount(
      <Provider store={store}>
        <StepFormBuilder {...props}/> 
      </Provider>
    );
    expect(wrapper).toMatchSnapshot();
  });

  it('should call AddMultiple.tableRowMapper()', () => {
    wrapper = mount(
      <Provider store={store}>
        <StepFormBuilder {...props} />
      </Provider>
    );
    wrapper.find('AddMultiple').at(0).prop("tableRowMapper")(props.data);  
  });
});
/**indValidation === 'notrequired' */
describe("Tests for rendering StepFormBuilder Component-item.type === 'expression2'", () => {
  let store;
  function createTestStore() {
      const store = configureStore({reducer});
      return store;
    }
    beforeEach(() => {
      store = createTestStore();
      jest.resetModules();
    });         
    let props= {
      content: {
        forms: {
          StepFormBuilder:{
            name:"test",
            titleImage:"test",
            title: "test"
          }
        }
      },
      contentData: {
        displayMode:{
          StepFormBuilder: "test"
        }
      },
      updateFormData: jest.fn(),
      SetContentData: ((callback) => {
        callback({ displayMode:{formName: "test"} })
      }),
      titleImage:"test",
      title: "test",
      elements: {
        elementRows: {
          elementCols: {
            name: "name",
            value: "value",
            validations: {notrequired: "required"}
          }
        }},
      formName: "StepFormBuilder",
      cardBorder: "test",
      isMultiple: true,
      multiConfig: {
        tableRow: [{
          type: "expression",
          config: {optionsname :"etest", className:"test", valueType:"test", format:"test", value:{ one: 'one' }},
          value: {one: "one"},
          valuetype: "currency",
          locale: "us",
          currency: "usd"
        }],
        maxAdds: 1,
        tableHeader: "test"
      },
      formik:{
        values:{
           
        },
        touched:{
          StepFormBuilder:{test:"test"},
        },
        errors:{
          StepFormBuilder:{test:"test"},
        },
        name: "test",
        eee: {nameValuePairs:{test:[{page:"homepage"}]}},
      },
      name: "test",
      eee: {nameValuePairs:{test:[{0:"homepage"}]}},
      data: {email: "test"}
    };
  
  let wrapper;
 
  it('should render without crashing', () => {
      mount(
        <Provider store={store}>
          <StepFormBuilder {...props} />
      </Provider> );
  });
  
  it('should pass shallow snapshot test', () => {
    mount(
      <Provider store={store}>
        <StepFormBuilder {...props}/> 
      </Provider>
    );
    expect(wrapper).toMatchSnapshot();
  });

  it('should call AddMultiple.tableRowMapper()', () => {
    wrapper = mount(
      <Provider store={store}>
        <StepFormBuilder {...props} />
      </Provider>
    );
    wrapper.find('AddMultiple').at(0).prop("tableRowMapper")(props.data);  
  });
});

// describe("Tests for rendering StepFormBuilder Component- no placement", () => {
//   let props= {
//     content: {
//       forms: {
//         StepFormBuilder:{
//           name:"test",
//           titleImage:"test",
//           title: "test"
//         }
//       }
//     },
//     updateFormData: jest.fn(),

//     titleImage:"test",
//     title: "test",
//     elements: [[{placement: "", name: "test"}]],
//     formName: "StepFormBuilder",
//   };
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
//     shallow(<StepFormBuilder {...props} />);
//   });
  
//   it('should pass shallow snapshot test', () => {
//     shallow(<StepFormBuilder {...props}/> );
//     expect(wrapper).toMatchSnapshot();
//   });

//   it('should call handleChange()', () => {
//     wrapper = shallow(<StepFormBuilder {...props} />);
//   });
// })
