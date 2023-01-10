import React from 'react'

import { configure, mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import FormSelector from './index';
import MultipleMultiSectionForm from './MultipleMultiSectionForm';
import MultiSectionForm from './MultiSectionForm';
import { act } from 'react-dom/test-utils';

configure({ adapter: new Adapter() });

// describe("Tests for rendering FormSelector Component-default", () => {

//   let props = {
//     content: {
//       forms: {
//         one:{
//           displayName:"test",
//         }
//       },
//       statusIcons: "test",
//       layout: {formType:"default" } 
//     },  
//     contentData: {
//       forms: {
//         one:{
//           displayName:"test",
//         }
//       },
//       statusIcons: "test",
//       layout: "test",
//       stepKeys: {currentStep: "one"},
//       formsList: {one: {current: "currentStep"}},
//       steps: {currentStep: "current"}
//     },     
//     stepKeys: [ "one"],
//     innerForm: true,
//     currentStep: "currentStep"
//   };
//   let wrapper;
  
//   it('should render without crashing', () => {
//     shallow( <FormSelector {...props} />);
//   });
  
//   it('should pass mount snapshot test', () => {
//     shallow(<FormSelector {...props}/>);
//       expect(wrapper).toMatchSnapshot();
//   });
// });

// describe("Tests for rendering FormSelector Component-multiSectionForm", () => {

//     let props = {
//       content: {
//         forms: {
//           one:{
//             displayName:"test",
//           }
//         },
//         statusIcons: "test",
//         layout: {formType:"multiSectionForm" } 
//       },  
//       contentData: {
//         forms: {
//           one:{
//             displayName:"test",
//           }
//         },
//         statusIcons: "test",
//         layout: "test",
//         stepKeys: {currentStep: "one"},
//         formsList: {one: {current: "currentStep"}},
//         steps: {currentStep: "current"}
//       },     
//       stepKeys: [ "one"],
//       innerForm: true,
//       currentStep: "currentStep"
//     };
//     let wrapper;
    
//     it('should render without crashing', () => {
//       shallow( <FormSelector {...props} />);
//     });
    
//     it('should pass mount snapshot test', () => {
//       shallow(<FormSelector {...props}/>);
//         expect(wrapper).toMatchSnapshot();
//     });
// });

// describe("Tests for rendering FormSelector Component-multipleMultiSectionForm", () => {

//   let props = {
//     content: {
//       forms: {
//         one:{
//           displayName:"test",
//         }
//       },
//       statusIcons: "test",
//       layout: {formType:"multipleMultiSectionForm" } 
//     },  
//     contentData: {
//       forms: {
//         one:{
//           displayName:"test",
//         }
//       },
//       statusIcons: "test",
//       layout: "test",
//       stepKeys: {currentStep: "one"},
//       formsList: {one: {current: "currentStep"}},
//       steps: {currentStep: "current"}
//     },     
//     stepKeys: [ "one"],
//     innerForm: true,
//     currentStep: "currentStep"
//   };
//   let wrapper;
  
//   it('should render without crashing', () => {
//     shallow( <FormSelector {...props} />);
//   });
  
//   it('should pass mount snapshot test', () => {
//     shallow(<FormSelector {...props}/>);
//       expect(wrapper).toMatchSnapshot();
//   });
// });

// describe("Tests for rendering FormSelector Component-searchForm", () => {

//   let props = {
//     content: {
//       forms: {
//         one:{
//           displayName:"test",
//         }
//       },
//       statusIcons: "test",
//       layout: {formType:"searchForm" } 
//     },  
//     contentData: {
//       forms: {
//         one:{
//           displayName:"test",
//         }
//       },
//       statusIcons: "test",
//       layout: "test",
//       stepKeys: {currentStep: "one"},
//       formsList: {one: {current: "currentStep"}},
//       steps: {currentStep: "current"}
//     },     
//     stepKeys: [ "one"],
//     innerForm: true,
//     currentStep: "currentStep"
//   };
//   let wrapper;
  
//   it('should render without crashing', () => {
//     shallow( <FormSelector {...props} />);
//   });
  
//   it('should pass mount snapshot test', () => {
//     shallow(<FormSelector {...props}/>);
//       expect(wrapper).toMatchSnapshot();
//   });
// });

// describe("Tests for rendering MultipleMultiSectionForm Component-multiSectionForm", () => {

//   let props = {
//     content: {
//       forms: {
//         one:{
//           displayName:"test",
//         }
//       },
//       statusIcons: "test",
//       layout: {formType:"multiSectionForm" , hideAddNewBotton: false} 
//     },  
//     contentData: {
//       forms: {
//         one:{
//           displayName:"test",
//         }
//       },
//       statusIcons: "test",
//       layout: "test",
//       stepKeys: {currentStep: "one"},
//       formsList: {one: {current: "currentStep"}},
//       steps: {currentStep: "current"}
//     },     
//     stepKeys: [ "one"],
//     innerForm: true,
//     currentStep: "currentStep",
//     steps: {currentStep: "current"},
//     handleSubmit: () => {}
//   };
//   let wrapper;
  
//   it('should render without crashing', () => {
//     shallow( <MultipleMultiSectionForm {...props} />);
//   });
  
//   it('should pass mount snapshot test', () => {
//     shallow(<MultipleMultiSectionForm {...props}/>);
//       expect(wrapper).toMatchSnapshot();
//   });

//   it('should call Button.onClick()', () => {
//     wrapper = shallow( <MultipleMultiSectionForm {...props} />);
//     let e = {preventDefault: () => {}}
//     wrapper.find('Button').at(0).prop("onClick")(e); 
//   });
// });

// describe("Tests for rendering MultipleMultiSectionForm Component-multiSectionForm-hideAddNewBotton", () => {

//   let props = {
//     content: {
//       forms: {
//         one:{
//           displayName:"test",
//         }
//       },
//       statusIcons: "test",
//       layout: {formType:"multiSectionForm" , hideAddNewBottonn: false} 
//     },  
//     contentData: {
//       forms: {
//         one:{
//           displayName:"test",
//         }
//       },
//       statusIcons: "test",
//       layout: "test",
//       stepKeys: {currentStep: "one"},
//       formsList: {one: {current: "currentStep"}},
//       steps: {currentStep: "current"}
//     },     
//     stepKeys: [ "one"],
//     innerForm: true,
//     currentStep: "currentStep",
//     steps: {currentStep: "current"},
//     handleSubmit: () => {}
//   };
//   let wrapper;
  
//   it('should render without crashing', () => {
//     shallow( <MultipleMultiSectionForm {...props} />);
//   });
  
//   it('should pass mount snapshot test', () => {
//     shallow(<MultipleMultiSectionForm {...props}/>);
//       expect(wrapper).toMatchSnapshot();
//   });

//   it('should call Button.onClick()', () => {
//     wrapper = shallow( <MultipleMultiSectionForm {...props} />);
//     let e = {preventDefault: () => {}}
//     wrapper.find('Button').at(0).prop("onClick")(e); 
//   });
// });

// describe("Tests for rendering multiSectionForm Component", () => {

//   let props = {
//     content: {
//       forms: {
//         one:{
//           displayName:"test",
//         }
//       },
//       statusIcons: "test",
//       layout: {formType:"multiSectionForm" , hideAddNewBotton: false} 
//     },  
//     contentData: {
//       forms: {
//         one:{
//           displayName:"test",
//         }
//       },
//       statusIcons: "test",
//       layout: "test",
//       stepKeys: {currentStep: "one"},
//       formsList: {one: {current: "currentStep"}},
//       steps: {currentStep: "current"}
//     },     
//     stepKeys: [ "one"],
//     innerForm: true,
//     currentStep: "currentStep",
//     steps: {currentStep: "current"},
//     add: true,
//     headerElementsLength: {one: "one"},
//     addRecord: () => {},
//     handleSubmit: () => {}
//   };
//   let wrapper;
  
//   it('should render without crashing', () => {
//     shallow( <MultiSectionForm {...props} />);
//   });
  
//   it('should pass mount snapshot test', () => {
//     shallow(<MultiSectionForm {...props}/>);
//       expect(wrapper).toMatchSnapshot();
//   });

//   it('should call Button.onClick()', () => {
//     wrapper = shallow( <MultiSectionForm {...props} />);
//     let e = {preventDefault: () => {}}
//     wrapper.find('Button').at(0).prop("onClick")(e); 
//   });
// });

