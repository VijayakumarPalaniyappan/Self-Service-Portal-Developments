import React from 'react'

import { configure, shallow, mount} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import InnerFormAddMultiple from './index';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import reducer from '../../../Store/Slices/reducer';
import { act } from 'react-dom/test-utils';
configure({ adapter: new Adapter() });
// cover saveAdditionalRecord() ok
describe("1.Tests for rendering InnerFormAddMultiple Component- renderTable(VIEW_ALL)", () => {

    let props = {
        name: "nameTest",
        formName: "home",
        innerFormName: ["page"],
        content:{
            forms:{
                nameTest:{viewConentOnly: true},
                home:{skipAddInitial: false, viewConentOnly: true},
                page:{viewConentOnly: true},
            },
            layout:{hideActions: true, hideAddNewBotton: false}
        },
        tableRowMapper:() => {return ["one"]},
        setAllFormData:() => {return {one:"one"}}, 
        setSkipAndGo:(() => {}),
        formik:{
            values:{
                nameTest:{page:{1: "one"}},
                home:[{display:"display"}, {display:"display"}, {display:"display"}, {display:"display"}]
            },
            touched:{
                nameTest:{page:{one: "one"}},
                home: "nameTest",
            },
            errors:{
                nameTest:{page:[{one: "one"}]},
                
            },
            dirty: true,
            setTouched: () => {return(4)},
            setValues:()=> new Promise( (resolve, reject) => {
                let name = 'Paul'
                if (name === 'Paul') {
                   resolve("Promise resolved successfully");
                }
                else {
                   reject(Error("Promise rejected"));
                }
             })
        },
        elements:[
            [{display: "display", placement: "test", name: "test"}]
        ],
        //eee: {nameValuePairs:{nameTest:{page:"homepage"}}},
        eee: {nameValuePairs:{nameTest:{page:{0:"homepage"}}}},


        maxAdds :5,
        tableHeaders:["one"]
    };

    let store;
    let wrapper;
   
    function createTestStore() {
      const store = configureStore({reducer});
      return store;
    }
    beforeEach(() => {
      store = createTestStore();
    });
  
    it('should render without crashing', () => {
        mount( 
            <Provider store={store}>
                <InnerFormAddMultiple {...props}/>
            </Provider >
        );
    });
    
    it('should pass render snapshot test', () => {
        const wrapper = shallow(
            <Provider store={store}>
              <InnerFormAddMultiple  {...props} />
            </Provider >
        );
        expect(wrapper).toMatchSnapshot();
    });

    it('should pass mount snapshot test', () => {
        const wrapper = mount(
            <Provider store={store}>
              <InnerFormAddMultiple  {...props} />
            </Provider >
        );
        expect(wrapper).toMatchSnapshot();
    });

    it('should call saveAdditionalRecord()', () => {
        let onClick = jest.fn();
        act( () => {
            wrapper = mount( 
                <Provider store={store}>
                    <InnerFormAddMultiple {...props} onClick={onClick()}/>
                </Provider >
            );
        console.log(wrapper.debug())

        });
        act( () => {
            wrapper.find('Button').simulate('click'); // saveAdditionalRecord
            wrapper.update()

        });
    });
});
//if (formik.values[formName][counter][ele.display])
describe("1.1Tests for rendering InnerFormAddMultiple Component- renderTable(VIEW_ALL)", () => {

    let props = {
        name: "nameTest",
        formName: "home",
        innerFormName: ["page"],
        content:{
            forms:{
                nameTest:{viewConentOnly: true},
                home:{skipAddInitial: false, viewConentOnly: true},
                page:{viewConentOnly: true},
            },
            layout:{hideActions: true, hideAddNewBotton: false}
        },
        tableRowMapper:() => {return ["one"]},
        setAllFormData:() => {return {one:"one"}}, 
        setSkipAndGo:(() => {}),
        formik:{
            values:{
                nameTest:{page:{1: "one"}},
                home:[{displaya:"display"}]
            },
            touched:{
                nameTest:{page:{one: "one"}},
                home: "nameTest",
            },
            errors:{
                nameTest:{page:[{one: "one"}]},
                
            },
            dirty: true,
            setTouched: () => {return(4)},
            setValues:()=> new Promise( (resolve, reject) => {
                let name = 'Paul'
                if (name === 'Paul') {
                   resolve("Promise resolved successfully");
                }
                else {
                   reject(Error("Promise rejected"));
                }
             })
        },
        elements:[
            [{display: "display", placement: "test", name: "test"}]
        ],
        //commented temporary
        // eee: {nameValuePairs:{nameTest:{page:"homepage"}}},
        maxAdds :5,
        eee: {nameValuePairs:{nameTest:{page:{0:"homepage"}}}},
        tableHeaders:["one"]
    };

    let store;
    let wrapper;
   
    function createTestStore() {
      const store = configureStore({reducer});
      return store;
    }
    beforeEach(() => {
      store = createTestStore();
    });
  
    it('should render without crashing', () => {
        mount( 
            <Provider store={store}>
                <InnerFormAddMultiple {...props}/>
            </Provider >
        );
    });
    
    it('should pass render snapshot test', () => {
        const wrapper = shallow(
            <Provider store={store}>
              <InnerFormAddMultiple  {...props} />
            </Provider >
        );
        expect(wrapper).toMatchSnapshot();
    });

    it('should pass mount snapshot test', () => {
        const wrapper = mount(
            <Provider store={store}>
              <InnerFormAddMultiple  {...props} />
            </Provider >
        );
        expect(wrapper).toMatchSnapshot();
    });

    it('should call saveAdditionalRecord()', () => {
        let onClick = jest.fn();
        act( () => {
            wrapper = mount( 
                <Provider store={store}>
                    <InnerFormAddMultiple {...props} onClick={onClick()}/>
                </Provider >
            );
        console.log(wrapper.debug())

        });
        act( () => {
            wrapper.find('Button').simulate('click'); // saveAdditionalRecord
            wrapper.update()

        });
    });
});
//if (row && rowKey <= counter)
describe("1.1 Tests for rendering InnerFormAddMultiple Component- renderTable(VIEW_ALL)", () => {

    let props = {
        name: "nameTest",
        formName: "home",
        innerFormName: ["page"],
        content:{
            forms:{
                nameTest:{viewConentOnly: true},
                home:{skipAddInitial: false, viewConentOnly: true},
                page:{viewConentOnly: true},
            },
            layout:{hideActions: true, hideAddNewBotton: false}
        },
        tableRowMapper:() => {return ["one"]},
        setAllFormData:() => {return {one:"one"}}, 
        setSkipAndGo:(() => {}),
        formik:{
            values:{
                nameTest:{pagea:{1: "one"}},
                home:[{display:"display"}]
            },
            touched:{
                nameTest:{page:{one: "one"}},
                home: "nameTest",
            },
            errors:{
                nameTest:{page:[{one: "one"}]},
                
            },
            dirty: true,
            setTouched: () => {return(4)},
            setValues:()=> new Promise( (resolve, reject) => {
                let name = 'Paul'
                if (name === 'Paul') {
                   resolve("Promise resolved successfully");
                }
                else {
                   reject(Error("Promise rejected"));
                }
             })
        },
        elements:[
            [{display: "display", placement: "test", name: "test"}]
        ],
        eee: {nameValuePairs:{nameTest:{page:"homepage"}}},
        maxAdds :5,
        tableHeaders:["one"]
    };

    let store;
    let wrapper;
   
    function createTestStore() {
      const store = configureStore({reducer});
      return store;
    }
    beforeEach(() => {
      store = createTestStore();
    });
  
    it('should render without crashing', () => {
        mount( 
            <Provider store={store}>
                <InnerFormAddMultiple {...props}/>
            </Provider >
        );
    });
    
    it('should pass render snapshot test', () => {
        const wrapper = shallow(
            <Provider store={store}>
              <InnerFormAddMultiple  {...props} />
            </Provider >
        );
        expect(wrapper).toMatchSnapshot();
    });

    it('should pass mount snapshot test', () => {
        const wrapper = mount(
            <Provider store={store}>
              <InnerFormAddMultiple  {...props} />
            </Provider >
        );
        expect(wrapper).toMatchSnapshot();
    });

    it('should call saveAdditionalRecord()', () => {
        let onClick = jest.fn();
        act( () => {
            wrapper = mount( 
                <Provider store={store}>
                    <InnerFormAddMultiple {...props} onClick={onClick()}/>
                </Provider >
            );
        console.log(wrapper.debug())

        });
        act( () => {
            wrapper.find('Button').simulate('click'); // saveAdditionalRecord
            wrapper.update()

        });
    });
});
// //  (formik.dirty && !formik.errors[name][innerFormName]), hideActions: false ok
describe("1.2Tests for rendering InnerFormAddMultiple Component- renderTable(VIEW_ALL)", () => {

    let props = {
        name: "nameTest",
        formName: "home",
        innerFormName: ["page"],
        content:{
            forms:{
                nameTest:{viewConentOnly: true},
                home:{skipAddInitial: false, viewConentOnly: true},
                page:{viewConentOnly: true},
            },
            layout:{hideActions: false, hideAddNewBotton: false}
        },
        tableRowMapper:() => {return ["one"]},
        setAllFormData:() => {return {one:"one"}}, 
        setSkipAndGo:(() => {}),
        formik:{
            values:{
                // nameTest:{page:[{0: "display"}, {1: "display"}]},
                nameTest:{page:[{0: "one"}, {1: "one"}, {2: "one"}]},
                //home:[{test:{test: "test"}}, {test:{test: "test"}}, {test:{test: "test"}}]
                home:[{testdisplay:{testvalue: "test"}}, 
                        {testdisplay:{testvalue: "test"}},
                        {testdisplay:{testvalue: "test"}},
                        {testdisplay:{testvalue: "test"}}]
            },
            touched:{
                nameTest:{page:{one: "one"}},
                home: "nameTest",
            },
            errors:{
                nameTest:{pagea:{}},
                
            },
            dirty: true,
            setTouched: () => {return(4)},
            setValues:()=> new Promise( (resolve, reject) => {
                let name = 'Paul'
                if (name === 'Paul') {
                   resolve("Promise resolved successfully");
                }
                else {
                   reject(Error("Promise rejected"));
                }
             })
        },
        elements:[
            [{display: "testdisplay", placement: "test", name: "test"}]
        ],
        eee: {nameValuePairs:{nameTest:{page:"homepage"}}},
        maxAdds :5,
        tableHeaders:["one"]
    };

    let store;
    let wrapper;
   
    function createTestStore() {
      const store = configureStore({reducer});
      return store;
    }
    beforeEach(() => {
      store = createTestStore();
    });
  
    it('should render without crashing', () => {
        mount( 
            <Provider store={store}>
                <InnerFormAddMultiple {...props}/>
            </Provider >
        );
    });
    
    it('should pass render snapshot test', () => {
        const wrapper = shallow(
            <Provider store={store}>
              <InnerFormAddMultiple  {...props} />
            </Provider >
        );
        expect(wrapper).toMatchSnapshot();
    });

    it('should pass mount snapshot test', () => {
        const wrapper = mount(
            <Provider store={store}>
              <InnerFormAddMultiple  {...props} />
            </Provider >
        );
        expect(wrapper).toMatchSnapshot();
    });

    it('should call saveAdditionalRecord() and editRecord(), saveEditedRecord', () => {
        let onClick = jest.fn();
        act( () => {
            wrapper = mount( 
                <Provider store={store}>
                    <InnerFormAddMultiple {...props} onClick={onClick()}/>
                </Provider >
            );
        });

        act( () => {
            wrapper.find('Button').simulate('click'); //addRecord
            
        });
        wrapper.update();
        act( () => {
            wrapper.find('FormPanel').find('Button').at(0).prop("onClick")();  //saveAdditionalRecord
        });
        wrapper.update();
        act( () => {
             wrapper.find('InnerFormAddMultiple').find('Icon').at(0).prop("onClick")(1);  //editRecord
        });
        wrapper.update();
        act( () => {
            wrapper.find('FormPanel').find('Button').at(0).prop("onClick")();  //saveEditedRecord
       });
    });
    it('should call saveAdditionalRecord() and editRecord(), saveEditedRecorde', () => {
        let onClick = jest.fn();
        act( () => {
            wrapper = mount( 
                <Provider store={store}>
                    <InnerFormAddMultiple {...props} onClick={onClick()}/>
                </Provider >
            );
        });

        act( () => {
            wrapper.find('Button').simulate('click'); //addRecord
            
        });
        wrapper.update();
        act( () => {
            wrapper.find('FormPanel').find('Button').at(0).prop("onClick")();  //saveAdditionalRecord
        });
        wrapper.update();
        act( () => {
             wrapper.find('InnerFormAddMultiple').find('Icon').at(0).prop("onClick")(1);  //editRecord
        });
        wrapper.update();
        act( () => {
            wrapper.find('FormPanel').find('Button').at(1).prop("onClick")();  //cancelEditRecord
       });
    });
    it('should call saveAdditionalRecord() and editRecord(), saveEditedRecord1', () => {
        let onClick = jest.fn();
        act( () => {
            wrapper = mount( 
                <Provider store={store}>
                    <InnerFormAddMultiple {...props} onClick={onClick()}/>
                </Provider >
            );
        });

        act( () => {
            wrapper.find('Button').simulate('click'); //addRecord
            
        });
        wrapper.update();
        act( () => {
            wrapper.find('FormPanel').find('Button').at(0).prop("onClick")();  //saveAdditionalRecord
        });
        wrapper.update();
        act( () => {
             wrapper.find('InnerFormAddMultiple').find('Icon').at(1).prop("onClick")(1);  //deleteRecord
        });
        
    });
    // it('should call saveAdditionalRecord() and editRecord(), cancelEditRecord, addRecord', () => {
    //     let onClick = jest.fn();
    //     act( () => {
    //         wrapper = mount( 
    //             <Provider store={store}>
    //                 <InnerFormAddMultiple {...props} onClick={onClick()}/>
    //             </Provider >
    //         );
    //     });
    //     act( () => {
    //         wrapper.find('Button').simulate('click'); //addRecord
            
    //     });
    //     wrapper.update();
    //     act( () => {
    //         wrapper.find('FormPanel').find('Button').at(0).prop("onClick")();  //saveAdditionalRecord
    //     });
    // });
    it('should call saveAdditionalRecord() and deleteRecord()', () => {
        let onClick = jest.fn();
        act( () => {
            wrapper = mount( 
                <Provider store={store}>
                    <InnerFormAddMultiple {...props} onClick={onClick()}/>
                </Provider >
            );
        });

        act( () => {
            wrapper.find('Button').simulate('click'); //addRecord
            
        });
        //console.log(wrapper.debug())
        wrapper.update();
        act( () => {
            wrapper.find('InnerFormAddMultiple').find('Button').at(1).prop("onClick")();  //cancelAdditionalRecord
        });
       
    });
});
//   formikValues.splice(key, 1);  ok
// describe("1.3Tests for rendering InnerFormAddMultiple Component- renderTable(VIEW_ALL)", () => {

//     let props = {
//         name: "nameTest",
//         formName: "home",
//         innerFormName: ["page"],
//         content:{
//             forms:{
//                 nameTest:{viewConentOnly: true},
//                 home:{skipAddInitial: false, viewConentOnly: true},
//                 page:{viewConentOnly: true},
//             },
//             layout:{hideActions: false, hideAddNewBotton: false}
//         },
//         tableRowMapper:() => {return ["one"]},
//         setAllFormData:() => {return {one:"one"}}, 
//         setSkipAndGo:(() => {}),
//         formik:{
//             values:{
//                 // nameTest:{page:{1: "one"}},
//                 home:{display:"display", 0:{display:"one"}, 1:{display: "one"}, 2:{display: "one"}},
//                 nameTest:{page:[{1: "one"}, {2: "one"}]}

//             },
//             touched:{
//                 nameTest:{page:{one: "one"}},
//                 home: "nameTest",
//             },
//             errors:{
//                 nameTest:{pagea:{}},
                
//             },
//             dirty: true,
//             setTouched: () => {return(4)},
//             setValues:()=> new Promise( (resolve, reject) => {
//                 let name = 'Paul'
//                 if (name === 'Paul') {
//                    resolve("Promise resolved successfully");
//                 }
//                 else {
//                    reject(Error("Promise rejected"));
//                 }
//              })
//         },
//         elements:[
//             [{display: "display", placement: "test", name: "test"}]
//         ],
//         eee: {nameValuePairs:{nameTest:{page:"homepage"}}},
//         maxAdds :5,
//         tableHeaders:["one"]
//     };

//     let store;
//     let wrapper;
   
//     function createTestStore() {
//       const store = configureStore({reducer});
//       return store;
//     }
//     beforeEach(() => {
//       store = createTestStore();
//     });
  
//     it('should render without crashing', () => {
//         mount( 
//             <Provider store={store}>
//                 <InnerFormAddMultiple {...props}/>
//             </Provider >
//         );
//     });
    
//     it('should pass render snapshot test', () => {
//         const wrapper = shallow(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });

//     it('should pass mount snapshot test', () => {
//         const wrapper = mount(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });

//     it('should call saveAdditionalRecord() and editRecord()', () => {
//         let onClick = jest.fn();
//         act( () => {
//             wrapper = mount( 
//                 <Provider store={store}>
//                     <InnerFormAddMultiple {...props} onClick={onClick()}/>
//                 </Provider >
//             );
//         });
//         act( () => {
//             wrapper.find('Button').simulate('click'); //addRecord
            
//         });
//         wrapper.update();
//         console.log(wrapper.debug())
//         wrapper.find('InnerFormAddMultiple').find('Button').at(0).prop("onClick")();  //saveAdditionalRecord
//         wrapper.update();
//         console.log(wrapper.debug())
//     });
//     it('should call saveAdditionalRecord() and deleteRecord()', () => {
//         let onClick = jest.fn();
//         act( () => {
//             wrapper = mount( 
//                 <Provider store={store}>
//                     <InnerFormAddMultiple {...props} onClick={onClick()}/>
//                 </Provider >
//             );
//         });
//         console.log(wrapper.debug())

//         act( () => {
//             wrapper.find('Button').simulate('click'); //addRecord
            
//         });
//         wrapper.update();
//         console.log(wrapper.debug())
//         wrapper.find('InnerFormAddMultiple').find('Button').at(1).prop("onClick")(0);  //cancelAdditionalRecord
//         wrapper.update();
//     });
// });
// describe("1.32Tests for rendering InnerFormAddMultiple Component- renderTable(VIEW_ALL)", () => {

//     let props = {
//         name: "nameTest",
//         formName: "home",
//         innerFormName: ["page"],
//         content:{
//             forms:{
//                 nameTest:{viewConentOnly: true},
//                 home:{skipAddInitial: false, viewConentOnly: true},
//                 page:{viewConentOnly: true},
//             },
//             layout:{hideActionss: false, hideAddNewBotton: false}
//         },
//         tableRowMapper:() => {return ["one"]},
//         setAllFormData:() => {return {one:"one"}}, 
//         setSkipAndGo:(() => {}),
//         formik:{
//             values:{
//                 // nameTest:{page:{1: "one"}},
//                 home:[{display:"display"}],
//                 nameTest:{page:{0: "one",1: "one", 2: "one"}}

//             },
//             touched:{
//                 nameTest:{page:{one: "one"}},
//                 home: "nameTest",
//             },
//             errors:{
//                 nameTest:{pagea:{}},
                
//             },
//             dirty: true,
//             setTouched: () => {return(4)},
//             setValues:()=> new Promise( (resolve, reject) => {
//                 let name = 'Paul'
//                 if (name === 'Paul') {
//                    resolve("Promise resolved successfully");
//                 }
//                 else {
//                    reject(Error("Promise rejected"));
//                 }
//              })
//         },
//         elements:[
//             [{display: "display", placement: "test", name: "test"}]
//         ],
//         eee: {nameValuePairs:{nameTest:{page:"homepage"}}},
//         maxAdds :5,
//         tableHeaders:["one"]
//     };

//     let store;
//     let wrapper;
   
//     function createTestStore() {
//       const store = configureStore({reducer});
//       return store;
//     }
//     beforeEach(() => {
//       store = createTestStore();
//     });
  
//     it('should render without crashing', () => {
//         mount( 
//             <Provider store={store}>
//                 <InnerFormAddMultiple {...props}/>
//             </Provider >
//         );
//     });
    
//     it('should pass render snapshot test', () => {
//         const wrapper = shallow(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });

//     it('should pass mount snapshot test', () => {
//         const wrapper = mount(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });

//     it('should call saveAdditionalRecord() and editRecord()', () => {
//         let onClick = jest.fn();
//         act( () => {
//             wrapper = mount( 
//                 <Provider store={store}>
//                     <InnerFormAddMultiple {...props} onClick={onClick()}/>
//                 </Provider >
//             );
//         });
//         act( () => {
//             wrapper.find('Button').simulate('click');
            
//         });
//         wrapper.update();
//         wrapper.find('InnerFormAddMultiple').find('Icon').at(0).prop("onClick")();  //editRecord
//         wrapper.update();
//         console.log(wrapper.debug())
//     });
//     it('should call saveAdditionalRecord() and deleteRecord()', () => {
//         let onClick = jest.fn();
//         act( () => {
//             wrapper = mount( 
//                 <Provider store={store}>
//                     <InnerFormAddMultiple {...props} onClick={onClick()}/>
//                 </Provider >
//             );
//         });
//         act( () => {
//             wrapper.find('Button').simulate('click');
            
//         });
//         wrapper.update();
//         wrapper.find('InnerFormAddMultiple').find('Icon').at(1).prop("onClick")();  //deleteRecord
//         wrapper.update();
//     });
// });


// //   formikValues.splice(key, 1); formikValues.push(skeletonData);
// describe("1.3.1Tests for rendering InnerFormAddMultiple Component- renderTable(VIEW_ALL)", () => {

//     let props = {
//         name: "nameTest",
//         formName: "home",
//         innerFormName: ["page"],
//         content:{
//             forms:{
//                 nameTest:{viewConentOnly: true},
//                 home:{skipAddInitial: false, viewConentOnly: true},
//                 page:{viewConentOnly: true},
//             },
//             layout:{hideActions: false, hideAddNewBotton: false}
//         },
//         tableRowMapper:() => {return ["one"]},
//         setAllFormData:() => {return {one:"one"}}, 
//         setSkipAndGo:(() => {}),
//         formik:{
//             values:{
//                 //nameTest:{page:{1: "one"}},
//                 nameTest:{page:{1: "one"}},
//                 home:[{display:"display"}]
//             },
//             touched:{
//                 nameTest:{page:{one: "one"}},
//                 home: "nameTest",
//             },
//             errors:{
//                 nameTest:{pagea:{}},
                
//             },
//             dirty: true,
//             setTouched: () => {return(4)},
//             setValues:()=> new Promise( (resolve, reject) => {
//                 let name = 'Paul'
//                 if (name === 'Paul') {
//                    resolve("Promise resolved successfully");
//                 }
//                 else {
//                    reject(Error("Promise rejected"));
//                 }
//              })
//         },
//         elements:[
//             [{display: "display", placement: "test", name: "test"}]
//         ],
//         eee: {nameValuePairs:{nameTest:{page:"homepage"}}},
//         maxAdds :5,
//         tableHeaders:["one"]
//     };

//     let store;
//     let wrapper;
   
//     function createTestStore() {
//       const store = configureStore({reducer});
//       return store;
//     }
//     beforeEach(() => {
//       store = createTestStore();
//     });
  
//     it('should render without crashing', () => {
//         mount( 
//             <Provider store={store}>
//                 <InnerFormAddMultiple {...props}/>
//             </Provider >
//         );
//     });
    
//     it('should pass render snapshot test', () => {
//         const wrapper = shallow(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });

//     it('should pass mount snapshot test', () => {
//         const wrapper = mount(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });

//     it('should call saveAdditionalRecord() and editRecord()', () => {
//         let onClick = jest.fn();
//         act( () => {
//             wrapper = mount( 
//                 <Provider store={store}>
//                     <InnerFormAddMultiple {...props} onClick={onClick()}/>
//                 </Provider >
//             );
//         });
//         act( () => {
//             wrapper.find('Button').simulate('click');
            
//         });
//         wrapper.update();
//         wrapper.find('InnerFormAddMultiple').find('Icon').at(0).prop("onClick")();  //editRecord
//         wrapper.update();
//         console.log(wrapper.debug())
//     });
//     it('should call saveAdditionalRecord() and deleteRecord()', () => {
//         let onClick = jest.fn();
//         act( () => {
//             wrapper = mount( 
//                 <Provider store={store}>
//                     <InnerFormAddMultiple {...props} onClick={onClick()}/>
//                 </Provider >
//             );
//         });
//         act( () => {
//             wrapper.find('Button').simulate('click');
            
//         });
//         wrapper.update();
//         wrapper.find('InnerFormAddMultiple').find('Icon').at(1).prop("onClick")();  //deleteRecord
//         wrapper.update();
//     });
// });
// //   formikValues.splice(key, 1); let field in formik.errors[name][innerFormName])
// describe("1.4Tests for rendering InnerFormAddMultiple Component- renderTable(VIEW_ALL)", () => {

//     let props = {
//         name: "nameTest",
//         formName: "home",
//         innerFormName: ["page"],
//         content:{
//             forms:{
//                 nameTest:{viewConentOnly: true},
//                 home:{skipAddInitial: false, viewConentOnly: true},
//                 page:{viewConentOnly: true},
//             },
//             layout:{hideActions: false, hideAddNewBotton: false}
//         },
//         tableRowMapper:() => {return ["one"]},
//         setAllFormData:() => {return {one:"one"}}, 
//         setSkipAndGo:(() => {}),
//         formik:{
//             values:{
//                 nameTest:{page:{1: "one"}},
//                 home:[{display:"display"}]
//             },
//             touched:{
//                 nameTest:{page:{one: "one"}},
//                 home: "nameTest",
//             },
//             errors:{
//                 nameTest:{page:["one"]},
                
//             },
//             dirty: true,
//             setTouched: () => {return(4)},
//             setValues:()=> new Promise( (resolve, reject) => {
//                 let name = 'Paul'
//                 if (name === 'Paul') {
//                    resolve("Promise resolved successfully");
//                 }
//                 else {
//                    reject(Error("Promise rejected"));
//                 }
//              })
//         },
//         elements:[
//             [{display: "display", placement: "test", name: "test"}]
//         ],
//         eee: {nameValuePairs:{nameTest:{page:"homepage"}}},
//         maxAdds :5,
//         tableHeaders:["one"]
//     };

//     let store;
//     let wrapper;
   
//     function createTestStore() {
//       const store = configureStore({reducer});
//       return store;
//     }
//     beforeEach(() => {
//       store = createTestStore();
//     });
  
//     it('should render without crashing', () => {
//         mount( 
//             <Provider store={store}>
//                 <InnerFormAddMultiple {...props}/>
//             </Provider >
//         );
//     });
    
//     it('should pass render snapshot test', () => {
//         const wrapper = shallow(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });

//     it('should pass mount snapshot test', () => {
//         const wrapper = mount(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });

//     it('should call saveAdditionalRecord() and editRecord()', () => {
//         let onClick = jest.fn();
//         act( () => {
//             wrapper = mount( 
//                 <Provider store={store}>
//                     <InnerFormAddMultiple {...props} onClick={onClick()}/>
//                 </Provider >
//             );
//         });
//         act( () => {
//             wrapper.find('Button').simulate('click');
            
//         });
//         wrapper.update();
//         wrapper.find('InnerFormAddMultiple').find('Icon').at(0).prop("onClick")();  //editRecord
//         wrapper.update();
//         console.log(wrapper.debug())
//     });
//     it('should call saveAdditionalRecord() and deleteRecord()', () => {
//         let onClick = jest.fn();
//         act( () => {
//             wrapper = mount( 
//                 <Provider store={store}>
//                     <InnerFormAddMultiple {...props} onClick={onClick()}/>
//                 </Provider >
//             );
//         });
//         act( () => {
//             wrapper.find('Button').simulate('click');
            
//         });
//         wrapper.update();
//         wrapper.find('InnerFormAddMultiple').find('Icon').at(1).prop("onClick")();  //deleteRecord
//         wrapper.update();
//     });
// });
// // // not clear
// describe("2.Tests - renderTable(VIEW_ALL)!content.layout.hideActions", () => {
//     let props = {
//         name: "nameTest",
//         formName: "home",
//         innerFormName: "page",
//         content:{
//             forms:{
//                 nameTest:{viewConentOnly: true},
//                 home:{skipAddInitial: false, viewConentOnly: true}
//             },
//             layout:{hideActionss: true, hideAddNewBotton: false}
//         },
//         tableRowMapper:() => {return ["one"]},
//         setAllFormData:() => {return {one:"one"}}, 
//         setSkipAndGo:(() => {}),
//         formik:{
//             values:{
//                 nameTest:{page:{0: "one"}},
//                 home:[{display:"display"}]
//             },
//             touched:{
//                 nameTesta:{one: "one"},
//                 home: "nameTest",
//             },
//             errors:{
//                 nameTest:[{page:{one: "one"}}]
//             },
//             dirty: true,
//             setTouched: () => {return(4)},
//             setValues:()=> new Promise( (resolve, reject) => {
//                 let name = 'Paul'
//                 if (name === 'Paul') {
//                    resolve("Promise resolved successfully");
//                 }
//                 else {
//                    reject(Error("Promise rejected"));
//                 }
//              })
//         },
//         elements:[
//             [{display: "display", placement: "test", name: "test"}]
//         ],
//         eee: {nameValuePairs:{nameTest:{page:"homepage"}}},
//         maxAdds :5,
//         tableHeaders:["one"]
//     };

//     let store;
//     let wrapper;
   
//     function createTestStore() {
//       const store = configureStore({reducer});
//       return store;
//     }
//     beforeEach(() => {
//       store = createTestStore();
//     });
  
//     it('should render without crashing', () => {
//         mount( 
//             <Provider store={store}>
//                 <InnerFormAddMultiple {...props}/>
//             </Provider >
//         );
//     });
    
//     it('should pass render snapshot test', () => {
//         const wrapper = shallow(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });

//     it('should pass mount snapshot test', () => {
//         const wrapper = mount(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });
// });
// describe("2.2 Tests - renderTable(VIEW_ALL)!content.layout.hideActions-Object.keys(formikTouched)", () => {
//     let props = {
//         name: "nameTest",
//         formName: "home",
//         innerFormName: ["page"],
//         content:{
//             forms:{
//                 nameTest:{viewConentOnly: true},
//                 home:{skipAddInitial: true, viewConentOnly: true}
//             },
//             layout:{hideActionss: true, hideAddNewBotton: false}
//         },
//         tableRowMapper:() => {return ["one"]},
//         setAllFormData:() => {return {one:"one"}}, 
//         setSkipAndGo:(() => {}),
//         formik:{
//             values:{
//                 nameTest:{page:{one: "one"}},
//                 home:[{display:"display"}]
//             },
//             touched:{
//                 nameTest:{page:{one: "one"}},
//                 home: "nameTest",
//             },
//             errors:{
//                 nameTest:[{page:{one: "one"}}]
//             },
//             dirty: true,
//             setTouched: () => {return(4)},
//             setValues:()=> new Promise( (resolve, reject) => {
//                 let name = 'Paul'
//                 if (name === 'Paul') {
//                    resolve("Promise resolved successfully");
//                 }
//                 else {
//                    reject(Error("Promise rejected"));
//                 }
//              })
//         },
//         elements:[
//             [{display: "display", placement: "test", name: "test"}]
//         ],
//         eee: {nameValuePairs:{nameTest:{page:"homepage"}}},
//         maxAdds :5,
//         tableHeaders:["one"]
//     };

//     let store;
//     let wrapper;
   
//     function createTestStore() {
//       const store = configureStore({reducer});
//       return store;
//     }
//     beforeEach(() => {
//       store = createTestStore();
//     });
  
//     it('should render without crashing', () => {
//         mount( 
//             <Provider store={store}>
//                 <InnerFormAddMultiple {...props}/>
//             </Provider >
//         );
//     });
    
//     it('should pass render snapshot test', () => {
//         const wrapper = shallow(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });

//     it('should pass mount snapshot test', () => {
//         const wrapper = mount(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });
//     //not needded
//     // it('should call editRecord()', () => {
//     //     let onClick = jest.fn();
//     //         wrapper = mount( 
//     //             <Provider store={store}>
//     //                 <InnerFormAddMultiple {...props} onClick={onClick()}/>
//     //             </Provider >
//     //         );
//     //         //console.log(wrapper.debug())
//     //     // wrapper.find('AddMultiple').find('Table').find('Icon').at(0).prop("onClick")();
//     //     // wrapper.find('AddMultiple').find('Table').find('Icon').at(1).prop("onClick")();
//     //     // wrapper.update()
//     // });
    
// });
// describe("2.3 Tests - renderTable(VIEW_ALL)!content.layout.hideActions-skipAddInitial:false", () => {
//     // call saveEditRecord, cancelEditRecord
//     let props = {
//         name: "nameTest",
//         formName: "home",
//         innerFormName: ["page"],
//         content:{
//             forms:{
//                 nameTest:{viewConentOnly: true},
//                 home:{skipAddInitial: false, viewConentOnly: false}
//             },
//             layout:{hideActionss: true, hideAddNewBotton: false}
//         },
//         tableRowMapper:() => {return ["one"]},
//         setAllFormData:() => {return {one:"one"}}, 
//         setSkipAndGo:(() => {}),
//         formik:{
//             values:{
//                 nameTest:{page:{0: "one"}},
//                 home:[{display:"display"}]
//             },
//             touched:{
//                 nameTest:{page:{one: "one"}},
//                 home: "nameTest",
//             },
//             errors:{
//                 nameTest:[{page:{one: "one"}}]
//             },
//             dirty: true,
//             setTouched: () => {return(4)},
//             setValues:()=> new Promise( (resolve, reject) => {
//                 let name = 'Paul'
//                 if (name === 'Paul') {
//                    resolve("Promise resolved successfully");
//                 }
//                 else {
//                    reject(Error("Promise rejected"));
//                 }
//              })
//         },
//         elements:[
//             [{display: "display", placement: "test", name: "test"}]
//         ],
//         eee: {nameValuePairs:{nameTest:{page:"homepage"}}},
//         maxAdds :5,
//         tableHeaders:["one"]
//     };

//     let store;
//     let wrapper;
   
//     function createTestStore() {
//       const store = configureStore({reducer});
//       return store;
//     }
//     beforeEach(() => {
//       store = createTestStore();
//     });
  
//     it('should render without crashing', () => {
//         mount( 
//             <Provider store={store}>
//                 <InnerFormAddMultiple {...props}/>
//             </Provider >
//         );
//     });
    
//     it('should pass render snapshot test', () => {
//         const wrapper = shallow(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });

//     it('should pass mount snapshot test', () => {
//         const wrapper = mount(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });
//     it('should call editRecord()', () => {
//         let onClick = jest.fn();
//             wrapper = mount( 
//                 <Provider store={store}>
//                     <InnerFormAddMultiple {...props} onClick={onClick()} />
//                     </Provider >
//             );
//         wrapper.find('AddMultiple').find('Table').find('Icon').at(0).prop("onClick")(); //edit
//         wrapper.update();
//         wrapper.find('Button').at(0).simulate('click');  //saveEditedRecord
//         wrapper.find('Button').at(1).simulate('click');  //cancelEditRecord

//     });
//     it('should call deleteRecord()', () => {
//         let onClick = jest.fn();
//             wrapper = mount( 
//                 <Provider store={store}>
//                     <InnerFormAddMultiple {...props} onClick={onClick()} />
//                     </Provider >
//             );
//         wrapper.find('AddMultiple').find('Table').find('Icon').at(1).prop("onClick")(); //delete
//         wrapper.update();
//         console.log(wrapper.debug())
//     });
// });
// describe("2.3.1 Tests - renderTable(VIEW_ALL)!content.layout.hideActions-skipAddInitial:false", () => {
//     // call saveEditRecord, cancelEditRecord
//     let props = {
//         name: "nameTest",
//         formName: "home",
//         innerFormName: ["page"],
//         content:{
//             forms:{
//                 nameTest:{viewConentOnly: true},
//                 home:{skipAddInitial: false, viewConentOnly: false}
//             },
//             layout:{hideActionss: true, hideAddNewBotton: false}
//         },
//         tableRowMapper:() => {return ["one"]},
//         setAllFormData:() => {return {one:"one"}}, 
//         setSkipAndGo:(() => {}),
//         formik:{
//             values:{
//                 nameTest:{page:{0: "one"}},
//                 home:[{display:"display"}]
//             },
//             touched:{
//                 nameTest:{page:{one: "one"}},
//                 home: "nameTest",
//             },
//             errors:{
//                 nameTestt:[]
//             },
//             dirty: true,
//             setTouched: () => {return(4)},
//             setValues:()=> new Promise( (resolve, reject) => {
//                 let name = 'Paul'
//                 if (name === 'Paul') {
//                    resolve("Promise resolved successfully");
//                 }
//                 else {
//                    reject(Error("Promise rejected"));
//                 }
//              })
//         },
//         elements:[
//             [{display: "display", placement: "test", name: "test"}]
//         ],
//         eee: {nameValuePairs:{nameTest:{page:"homepage"}}},
//         maxAdds :5,
//         tableHeaders:["one"]
//     };

//     let store;
//     let wrapper;
   
//     function createTestStore() {
//       const store = configureStore({reducer});
//       return store;
//     }
//     beforeEach(() => {
//       store = createTestStore();
//     });
  
//     it('should render without crashing', () => {
//         mount( 
//             <Provider store={store}>
//                 <InnerFormAddMultiple {...props}/>
//             </Provider >
//         );
//     });
    
//     it('should pass render snapshot test', () => {
//         const wrapper = shallow(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });

//     it('should pass mount snapshot test', () => {
//         const wrapper = mount(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });
//     it('should call editRecord()', () => {
//         let onClick = jest.fn();
//             wrapper = mount( 
//                 <Provider store={store}>
//                     <InnerFormAddMultiple {...props} onClick={onClick()} />
//                     </Provider >
//             );
//         wrapper.find('AddMultiple').find('Table').find('Icon').at(0).prop("onClick")(); //edit
//         wrapper.update();
//         console.log(wrapper.debug())
//         wrapper.find('Button').at(0).simulate('click');  //saveEditedRecord
//     });
//     it('should call deleteRecord()', () => {
//         let onClick = jest.fn();
//             wrapper = mount( 
//                 <Provider store={store}>
//                     <InnerFormAddMultiple {...props} onClick={onClick()} />
//                 </Provider >
//             );
//         wrapper.find('AddMultiple').find('Table').find('Icon').at(1).prop("onClick")(); //delete
//         wrapper.update();
//     });
// });
// describe("2.4 Tests - renderTable(VIEW_ALL)!content.layout.hideActions-skipAddInitial:true", () => {
//     let props = {
//         name: "nameTest",
//         formName: "home",
//         innerFormName: ["page"],
//         content:{
//             forms:{
//                 nameTest:{viewConentOnly: true},
//                 home:{skipAddInitial: true, viewConentOnly: false}
//             },
//             layout:{hideActions: false, hideAddNewBotton: false}
//         },
//         tableRowMapper:() => {return ["one"]},
//         setAllFormData:() => {return ["one"]},
//         setSkipAndGo:(() => {}),
//         formik:{
//             values:{
//                 nameTest:{page:{0: "one"}},
//                 home:[{display:"display"}]
//             },
//             touched:{
//                 nameTest:{page:{one: "one"}},
//                 home: "nameTest",
//             },
//             errors:{
//                 nameTest:[{page:{one: "one"}}]
//             },
//             dirty: true,
//             setTouched: () => {return(4)},
//             setValues:()=> new Promise( (resolve, reject) => {
//                 let name = 'Paul'
//                 if (name === 'Paul') {
//                    resolve("Promise resolved successfully");
//                 }
//                 else {
//                    reject(Error("Promise rejected"));
//                 }
//              })
//         },
//         elements:[
//             [{display: "display", placement: "test", name: "test"}]
//         ],
//         eee: {nameValuePairs:{nameTest:{page:"homepage"}}},
//         maxAdds :5,
//         tableHeaders:["one"]
//     };

//     let store;
//     let wrapper;
   
//     function createTestStore() {
//       const store = configureStore({reducer});
//       return store;
//     }
//     beforeEach(() => {
//       store = createTestStore();
//     });
  
//     it('should render without crashing', () => {
//         mount( 
//             <Provider store={store}>
//                 <InnerFormAddMultiple {...props}/>
//             </Provider >
//         );
//     });
    
//     it('should pass render snapshot test', () => {
//         const wrapper = shallow(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });

//     it('should pass mount snapshot test', () => {
//         const wrapper = mount(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });
//     it('should call editRecord()', () => {
//         let onClick = jest.fn();
//             wrapper = mount( 
//                 <Provider store={store}>
//                     <InnerFormAddMultiple {...props} onClick={onClick()}/>
//                 </Provider >
//             );
//         act( () => {
//             wrapper.find('AddMultiple').find('Table').find('Icon').at(0).prop("onClick")();  //editRecord
//             wrapper.find('AddMultiple').find('Table').find('Icon').at(1).prop("onClick")();  //deleteRecord
//             wrapper.update();
//         });
//     });
// });
// describe("2.5 Tests - renderTable(VIEW_ALL)!content.layout.hideActions-skipAddInitial:true", () => {
//     let props = {
//         name: "nameTest",
//         formName: "home",
//         innerFormName: ["page"],
//         content:{
//             forms:{
//                 nameTest:{viewConentOnly: true},
//                 home:{skipAddInitial: false, viewConentOnly: false}
//             },
//             layout:{hideActionss: true, hideAddNewBotton: false}
//         },
//         tableRowMapper:() => {return ["one"]},
//         setAllFormData:() => {return ["one"]},
//         setSkipAndGo:(() => {}),
//         formik:{
//             values:{
//                 nameTest:{page:{0: "one"}},
//                 home:[{display:"display"}]
//             },
//             touched:{
//                 nameTest:{page:{one: "one"}},
//                 home: "nameTest",
//             },
//             errors:{
//                 nameTest:[{page:{one: "one"}}]
//             },
//             dirty: true,
//             setTouched: () => {return(4)},
//             setValues:()=> new Promise( (resolve, reject) => {
//                 let name = 'Paul'
//                 if (name === 'Paul') {
//                    resolve("Promise resolved successfully");
//                 }
//                 else {
//                    reject(Error("Promise rejected"));
//                 }
//              })
//         },
//         elements:[
//             [{display: "display", placement: "test", name: "test"}]
//         ],
//         eee: {nameValuePairs:{nameTest:{page:"homepage"}}},
//         maxAdds :5,
//         tableHeaders:["one"]
//     };

//     let store;
//     let wrapper;
   
//     function createTestStore() {
//       const store = configureStore({reducer});
//       return store;
//     }
//     beforeEach(() => {
//       store = createTestStore();
//     });
  
//     it('should render without crashing', () => {
//         mount( 
//             <Provider store={store}>
//                 <InnerFormAddMultiple {...props}/>
//             </Provider >
//         );
//     });
    
//     it('should pass render snapshot test', () => {
//         const wrapper = shallow(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });

//     it('should pass mount snapshot test', () => {
//         const wrapper = mount(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });
//     it('should call editRecord()', () => {
//         let onClick = jest.fn();
//             wrapper = mount( 
//                 <Provider store={store}>
//                     <InnerFormAddMultiple {...props} onClick={onClick()}/>
//                 </Provider >
//             );
//             wrapper.update()
//         console.log(wrapper.debug())
//         act( () => {
//             wrapper.find('AddMultiple').find('Table').find('Icon').at(0).prop("onClick")();  //editRecord
//             wrapper.find('AddMultiple').find('Table').find('Icon').at(1).prop("onClick")();  //deleteRecord
//             wrapper.update();
//         });
//     });
// });
// //(formik.dirty && !formik.errors[name][innerFormName])
// describe("3.Tests for rendering AddMultiple Component- renderForm(ADD_INITIAL)", () => {

//     let props = {
//         name: "nameTest",
//         formName: "home",
//         innerFormName: ["page"],
//         content:{
//             forms:{
//                 nameTest:{viewConentOnly: true},
//                 home:{skipAddInitial: false, viewConentOnly: false},
//                 page:{skipAddInitial : false},
//             },
//             layout:{hideActions: true, hideAddNewBotton: false}
//         },
//         tableRowMapper:() => {return ["one"]},
//         setAllFormData:() => {return {one:"one"}}, 
//         formik:{
//             values:{
//                 nameTest:[{page:{one: "one"}}],
//                 //home:[{display:"display"}]
//                 home:{1:{display:"display"}, 2:{display:"display"}}

//             },
//             touched:{
//                 nameTest:[{page:{one: "one"}}],
//                 home: "nameTest",
//             },
//             errors:{
//                 nameTest:[{page:{}}],
//             },
//             dirty: true,
//             setTouched: () => {return(4)},
//             setValues:()=> new Promise( (resolve, reject) => {

//                 let name = 'Paul'
       
//                 if (name === 'Paul') {
//                    resolve("Promise resolved successfully");
//                 }
//                 else {
//                    reject(Error("Promise rejected"));
//                 }
//              })
//         },
//         elements:[
//             [{display: "display", placement: "test", name: "test"}]
//         ],
//         eee: {nameValuePairs:{nameTest:{page:"homepage"}}},
//         maxAdds :5,
//         tableHeaders:["one"]
//     };

//     let store;
//     let wrapper;
   
//     function createTestStore() {
//       const store = configureStore({reducer});
//       return store;
//     }
//     beforeEach(() => {
//       store = createTestStore();
//     });
  
//     it('should render without crashing', () => {
//         mount( 
//             <Provider store={store}>
//                 <InnerFormAddMultiple {...props}/>
//             </Provider >
//         );
//     });
    
//     it('should pass render snapshot test', () => {
//         const wrapper = shallow(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });

//     it('should pass mount snapshot test', () => {
//         const wrapper = mount(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });
//     it('should call saveAdditionalRecord()', () => {
//         let onClick = jest.fn();
//         act( () => {
//             wrapper = mount( 
//                 <Provider store={store}>
//                     <InnerFormAddMultiple {...props} onClick={onClick()}/>
//                 </Provider >
//             );
//         });
//         act( () => {
//             wrapper.find('Button').simulate('click');
//             wrapper.update();
//             console.log(wrapper.debug())
//         });
//     });
// });

// //not formik.values[formName][counter][ele.display])
// describe("3.3.Tests for rendering AddMultiple Component- renderForm(ADD_INITIAL)", () => {
//     let props = {
//         name: "nameTest",
//         formName: "home",
//         innerFormName: ["page"],
//         content:{
//             forms:{
//                 nameTest:{viewConentOnly: true},
//                 home:{skipAddInitial: false, viewConentOnly: false},
//                 page:{skipAddInitial : false},
//             },
//             layout:{hideActions: false, hideAddNewBotton: false}
//         },
//         tableRowMapper:() => {return ["one"]},
//         setAllFormData:() => {return {one:"one"}}, 
//         setSkipAndGo: () => {},
//         formik:{
//             values:{
//                 nameTest:{page:[{0: "one"}, {1: "one"}]},
//                 //home:[{display:"display"}]
//                 home:{1:{displaya:"display"}, 2:{displaya:"display"}}

//             },
//             touched:{
//                 nameTest:{page:{one: "one"}},
//                 home: "nameTest",
//             },
//             errors:{
//                 nameTest:[{page:{one: "one"}}]
//             },
//             dirty: true,
//             setTouched: () => {return(4)},
//             setValues:()=> new Promise( (resolve, reject) => {
//                 let name = 'Paul'
//                 if (name === 'Paul') {
//                    resolve("Promise resolved successfully");
//                 }
//                 else {
//                    reject(Error("Promise rejected"));
//                 }
//              })
//         },
//         elements:[
//             [{display: "display", placement: "test", name: "test"}]
//         ],
//         eee: {nameValuePairs:{nameTest:{page:"homepage"}}},
//         maxAdds :5,
//         tableHeaders:["one"]
//     };

//     let store;
//     let wrapper;
   
//     function createTestStore() {
//       const store = configureStore({reducer});
//       return store;
//     }
//     beforeEach(() => {
//       store = createTestStore();
//     });
  
//     it('should render without crashing', () => {
//         mount( 
//             <Provider store={store}>
//                 <InnerFormAddMultiple {...props}/>
//             </Provider >
//         );
//     });
    
//     it('should pass render snapshot test', () => {
//         const wrapper = shallow(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });

//     it('should pass mount snapshot test', () => {
//         const wrapper = mount(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });
//     it('should call saveAdditionalRecord()', () => {
//         let onClick = jest.fn();
//         act( () => {
//             wrapper = mount( 
//                 <Provider store={store}>
//                     <InnerFormAddMultiple {...props} onClick={onClick()}/>
//                 </Provider >
//             );
//         });
//         wrapper.find('Button').simulate('click');
//         wrapper.update();
//         //console.log(wrapper.debug())
//         // act( () => {
//         //     wrapper.find('InnerFormAddMultiple').find('Table').find('Icon').at(0).prop("onClick")();  //editRecord
//         //     wrapper.find('InnerFormAddMultiple').find('Table').find('Icon').at(1).prop("onClick")();  //deleteRecord
//         //     //wrapper.update();
//         // });
//     });
// });
// // no display, no placement
// describe("3.44.Tests for rendering AddMultiple Component- renderForm(ADD_INITIAL)", () => {
//     let props = {
//         name: "nameTest",
//         formName: "home",
//         innerFormName: ["page"],
//         content:{
//             forms:{
//                 nameTest:{viewConentOnly: true},
//                 home:{skipAddInitial: false, viewConentOnly: false},
//                 page:{skipAddInitial : false},
//             },
//             layout:{hideActions: false, hideAddNewBotton: false}
//         },
//         tableRowMapper:() => {return ["one"]},
//         setAllFormData:() => {return {one:"one"}}, 
//         setSkipAndGo: () => {},
//         formik:{
//             values:{
//                 nameTest:{page:[{0: "one"}, {1: "one"}]},
//                 //home:[{display:"display"}]
//                 home:{1:{displaya:"display"}, 2:{displaya:"display"}}

//             },
//             touched:{
//                 nameTest:{page:{one: "one"}},
//                 home: "nameTest",
//             },
//             errors:{
//                 nameTest:[{page:{one: "one"}}]
//             },
//             dirty: true,
//             setTouched: () => {return(4)},
//             setValues:()=> new Promise( (resolve, reject) => {
//                 let name = 'Paul'
//                 if (name === 'Paul') {
//                    resolve("Promise resolved successfully");
//                 }
//                 else {
//                    reject(Error("Promise rejected"));
//                 }
//              })
//         },
//         elements:[
//             [{display: "", placement: "", name: "test"}]
//         ],
//         eee: {nameValuePairs:{nameTest:{page:"homepage"}}},
//         maxAdds :5,
//         tableHeaders:["one"]
//     };

//     let store;
//     let wrapper;
   
//     function createTestStore() {
//       const store = configureStore({reducer});
//       return store;
//     }
//     beforeEach(() => {
//       store = createTestStore();
//     });
  
//     it('should render without crashing', () => {
//         mount( 
//             <Provider store={store}>
//                 <InnerFormAddMultiple {...props}/>
//             </Provider >
//         );
//     });
    
//     it('should pass render snapshot test', () => {
//         const wrapper = shallow(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });

//     it('should pass mount snapshot test', () => {
//         const wrapper = mount(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });
//     // it('should call saveAdditionalRecord()', () => {
//     //     let onClick = jest.fn();
//     //     act( () => {
//     //         wrapper = mount( 
//     //             <Provider store={store}>
//     //                 <InnerFormAddMultiple {...props} onClick={onClick()}/>
//     //             </Provider >
//     //         );
//     //     });
//     //     wrapper.find('Button').simulate('click');
//     //     wrapper.update();
//     //     //console.log(wrapper.debug())
//     //     // act( () => {
//     //     //     wrapper.find('InnerFormAddMultiple').find('Table').find('Icon').at(0).prop("onClick")();  //editRecord
//     //     //     wrapper.find('InnerFormAddMultiple').find('Table').find('Icon').at(1).prop("onClick")();  //deleteRecord
//     //     //     //wrapper.update();
//     //     // });
//     // });
// });
// //content.forms[innerFormName].skipAddInitial === true
// describe("3.4.Tests for rendering AddMultiple Component- renderForm(ADD_INITIAL)", () => {

//     let props = {
//         name: "nameTest",
//         formName: "home",
//         innerFormName: ["page"],
//         content:{
//             forms:{
//                 nameTest:{viewConentOnly: true},
//                 home:{skipAddInitial: false, viewConentOnly: false},
//                 page:{skipAddInitial : true},

//             },
//             layout:{hideActions: false, hideAddNewBotton: false}
//         },
//         tableRowMapper:() => {return ["one"]},
//         setAllFormData:() => {return {one:"one"}}, 
//         setSkipAndGo: () => {},
//         formik:{
//             values:{
//                 nameTest:{page:[{0: "one"}, {1: "one"}]},
//                 //home:[{display:"display"}]
//                 home:{1:{displaya:"display"}, 2:{displaya:"display"}}

//             },
//             touched:{
//                 nameTest:{page:{one: "one"}},
//                 home: {home:"nameTest"},
//             },
//             errors:{
//                 nameTest:[{page:{one: "one"}}]
//             },
//             dirty: true,
//             setTouched: () => {return(4)},
//             setValues:()=> new Promise( (resolve, reject) => {
//                 let name = 'Paul'
//                 if (name === 'Paul') {
//                    resolve("Promise resolved successfully");
//                 }
//                 else {
//                    reject(Error("Promise rejected"));
//                 }
//              })
//         },
//         elements:[
//             [{display: "display", placement: "test", name: "test"}]
//         ],
//         eee: {nameValuePairs:{nameTest:{page:"homepage"}}},
//         maxAdds :5,
//         tableHeaders:["one"]
//     };

//     let store;
//     let wrapper;
   
//     function createTestStore() {
//       const store = configureStore({reducer});
//       return store;
//     }
//     beforeEach(() => {
//       store = createTestStore();
//     });
  
//     it('should render without crashing', () => {
//         mount( 
//             <Provider store={store}>
//                 <InnerFormAddMultiple {...props}/>
//             </Provider >
//         );
//     });
    
//     it('should pass render snapshot test', () => {
//         const wrapper = shallow(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });

//     it('should pass mount snapshot test', () => {
//         const wrapper = mount(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });
//     it('should call saveAdditionalRecord()', () => {
//         let onClick = jest.fn();
//         act( () => {
//             wrapper = mount( 
//                 <Provider store={store}>
//                     <InnerFormAddMultiple {...props} onClick={onClick()}/>
//                 </Provider >
//             );
//         });
//         wrapper.find('Button').simulate('click');
//         wrapper.update();
//         wrapper.find('InnerFormAddMultiple').find('Button').at(0).prop("onClick")();  //saveAdditionalRecord
//     });
//     it('should call addRecord(), saveAdditionalRecord()-1', () => {
//         let onClick = jest.fn();
//         act( () => {
//             wrapper = mount( 
//                 <Provider store={store}>
//                     <InnerFormAddMultiple {...props} onClick={onClick()}/>
//                 </Provider >
//             );
//         });
//         wrapper.find('Button').simulate('click'); //addRecord
//         wrapper.update();
//         wrapper.find('InnerFormAddMultiple').find('Button').at(1).prop("onClick")();  //cancelAdditionalRecord

//     });
// });
// //content.forms[innerFormName].skipAddInitial === true,  (counter === 0)
// describe("3.5.Tests for rendering AddMultiple Component- renderForm(ADD_INITIAL )", () => {

//     let props = {
//         name: "nameTest",
//         formName: "home",
//         innerFormName: ["page"],
//         content:{
//             forms:{
//                 nameTest:{viewConentOnly: true},
//                 home:{skipAddInitial: false, viewConentOnly: false},
//                 page:{skipAddInitial : true},

//             },
//             layout:{hideActions: false, hideAddNewBotton: false}
//         },
//         tableRowMapper:() => {return ["one"]},
//         setAllFormData:() => {return {one:"one"}}, 
//         setSkipAndGo: () => {},
//         formik:{
//             values:{
//                 nameTest:{page:[{0: "one"}]},
//                 //home:[{display:"display"}]
//                 home:{1:{displaya:"display"}, 2:{displaya:"display"}}

//             },
//             touched:{
//                 nameTest:{page:{one: "one"}},
//                 home: {home:"nameTest"},
//             },
//             errors:{
//                 nameTest:[{page:{one: "one"}}]
//             },
//             dirty: true,
//             setTouched: () => {return(4)},
//             setValues:()=> new Promise( (resolve, reject) => {
//                 let name = 'Paul'
//                 if (name === 'Paul') {
//                    resolve("Promise resolved successfully");
//                 }
//                 else {
//                    reject(Error("Promise rejected"));
//                 }
//              })
//         },
//         elements:[
//             [{display: "display", placement: "test", name: "test"}]
//         ],
//         eee: {nameValuePairs:{nameTest:{page:"homepage"}}},
//         maxAdds :5,
//         tableHeaders:["one"]
//     };

//     let store;
//     let wrapper;
   
//     function createTestStore() {
//       const store = configureStore({reducer});
//       return store;
//     }
//     beforeEach(() => {
//       store = createTestStore();
//     });
  
//     it('should render without crashing', () => {
//         mount( 
//             <Provider store={store}>
//                 <InnerFormAddMultiple {...props}/>
//             </Provider >
//         );
//     });
    
//     it('should pass render snapshot test', () => {
//         const wrapper = shallow(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });

//     it('should pass mount snapshot test', () => {
//         const wrapper = mount(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });
//     it('should call saveAdditionalRecord()', () => {
//         let onClick = jest.fn();
//         act( () => {
//             wrapper = mount( 
//                 <Provider store={store}>
//                     <InnerFormAddMultiple {...props} onClick={onClick()}/>
//                 </Provider >
//             );
//         });
//         wrapper.find('Button').simulate('click');
//         wrapper.update();
//         wrapper.find('InnerFormAddMultiple').find('Button').at(0).prop("onClick")();  //saveAdditionalRecord

//     });
//     it('should call addRecord(), saveAdditionalRecord()-1', () => {
//         let onClick = jest.fn();
//         act( () => {
//             wrapper = mount( 
//                 <Provider store={store}>
//                     <InnerFormAddMultiple {...props} onClick={onClick()}/>
//                 </Provider >
//             );
//         });
//         wrapper.find('Button').simulate('click'); //addRecord
//         wrapper.update();
//         wrapper.find('InnerFormAddMultiple').find('Button').at(1).prop("onClick")();  //cancelAdditionalRecord

//     });
// });
// //content.forms[innerFormName].skipAddInitial === true,  (counter === 0) branches
// describe("3.5.1.Tests for rendering AddMultiple Component- renderForm(ADD_INITIAL )", () => {

//     let props = {
//         name: "nameTest",
//         formName: "home",
//         innerFormName: ["page"],
//         content:{
//             forms:{
//                 nameTest:{viewConentOnly: true},
//                 home:{skipAddInitial: false, viewConentOnly: false},
//                 page:{skipAddInitial : true},

//             },
//             layout:{hideActions: false, hideAddNewBotton: false}
//         },
//         tableRowMapper:() => {return ["one"]},
//         setAllFormData:() => {return {one:"one"}}, 
//         setSkipAndGo: () => {},
//         formik:{
//             values:{
//                 nameTest:{page:[{}]},
//                 home:[{display:"display"}, {display:"display"}, {display:"display"}, {display:"display"}]
//                 //home:{1:{displaya:"display"}, 2:{displaya:"display"}}

//             },
//             touched:{
//                 nameTest:{page:{one: "one"}},
//                 home: {home:"nameTest"},
//             },
//             errors:{
//                 nameTest:{page:{1: "one"}}
//             },
//             dirty: true,
//             setTouched: () => {return(4)},
//             setValues:()=> new Promise( (resolve, reject) => {
//                 let name = 'Paul'
//                 if (name === 'Paul') {
//                    resolve("Promise resolved successfully");
//                 }
//                 else {
//                    reject(Error("Promise rejected"));
//                 }
//              })
//         },
//         elements:[
//             [{display: "display", placement: "test", name: "test"}]
//         ],
//         eee: {nameValuePairs:{nameTest:{page:"homepage"}}},
//         maxAdds :5,
//         tableHeaders:["one"]
//     };

//     let store;
//     let wrapper;
   
//     function createTestStore() {
//       const store = configureStore({reducer});
//       return store;
//     }
//     beforeEach(() => {
//       store = createTestStore();
//     });
  
//     it('should render without crashing', () => {
//         mount( 
//             <Provider store={store}>
//                 <InnerFormAddMultiple {...props}/>
//             </Provider >
//         );
//     });
    
//     it('should pass render snapshot test', () => {
//         const wrapper = shallow(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });

//     it('should pass mount snapshot test', () => {
//         const wrapper = mount(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });
//     it('should call saveAdditionalRecord()', () => {
//         let onClick = jest.fn();
//         act( () => {
//             wrapper = mount( 
//                 <Provider store={store}>
//                     <InnerFormAddMultiple {...props} onClick={onClick()}/>
//                 </Provider >
//             );
//         });
//         wrapper.find('Button').simulate('click');
//         wrapper.update();
//         wrapper.find('InnerFormAddMultiple').find('Button').at(0).prop("onClick")();  //saveAdditionalRecord
//     });
//     it('should call addRecord(), saveAdditionalRecord()-1', () => {
//         let onClick = jest.fn();
//         act( () => {
//             wrapper = mount( 
//                 <Provider store={store}>
//                     <InnerFormAddMultiple {...props} onClick={onClick()}/>
//                 </Provider >
//             );
//         });
//         wrapper.find('Button').simulate('click'); //addRecord
//         wrapper.update();
//         wrapper.find('InnerFormAddMultiple').find('Button').at(1).prop("onClick")();  //cancelAdditionalRecord
//     });
// });

// //   formikValues.splice(key, 1);counter === 0
// describe("1.3.11Tests for rendering InnerFormAddMultiple Component- renderTable(VIEW_ALL)", () => {

//     let props = {
//         name: "nameTest",
//         formName: "home",
//         innerFormName: ["page"],
//         content:{
//             forms:{
//                 nameTest:{viewConentOnly: true},
//                 home:{skipAddInitial: false, viewConentOnly: true},
//                 page:{viewConentOnly: true},
//             },
//             layout:{hideActions: false, hideAddNewBotton: false}
//         },
//         tableRowMapper:() => {return ["one"]},
//         setAllFormData:() => {return {one:"one"}}, 
//         setSkipAndGo:(() => {}),
//         formik:{
//             values:{
//                 nameTest:{page:{1: "one"}},
//                 home:[{display:"display"}]
//             },
//             touched:{
//                 nameTest:{page:{one: "one"}},
//                 home: "nameTest",
//             },
//             errors:{
//                 nameTest:{pagea:{}},
                
//             },
//             dirty: true,
//             setTouched: () => {return(4)},
//             setValues:()=> new Promise( (resolve, reject) => {
//                 let name = 'Paul'
//                 if (name === 'Paul') {
//                    resolve("Promise resolved successfully");
//                 }
//                 else {
//                    reject(Error("Promise rejected"));
//                 }
//              })
//         },
//         elements:[
//             [{display: "display", placement: "test", name: "test"}]
//         ],
//         eee: {nameValuePairs:{nameTest:{page:"homepage"}}},
//         maxAdds :5,
//         tableHeaders:["one"]
//     };

//     let store;
//     let wrapper;
   
//     function createTestStore() {
//       const store = configureStore({reducer});
//       return store;
//     }
//     beforeEach(() => {
//       store = createTestStore();
//     });
  
//     it('should render without crashing', () => {
//         mount( 
//             <Provider store={store}>
//                 <InnerFormAddMultiple {...props}/>
//             </Provider >
//         );
//     });
    
//     it('should pass render snapshot test', () => {
//         const wrapper = shallow(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });

//     it('should pass mount snapshot test', () => {
//         const wrapper = mount(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });

//     it('should call saveAdditionalRecord() and editRecord()', () => {
//         let onClick = jest.fn();
//         act( () => {
//             wrapper = mount( 
//                 <Provider store={store}>
//                     <InnerFormAddMultiple {...props} onClick={onClick()}/>
//                 </Provider >
//             );
//         });
//         act( () => {
//             wrapper.find('Button').simulate('click');
            
//         });
//         // wrapper.update();
//         // wrapper.find('InnerFormAddMultiple').find('Icon').at(0).prop("onClick")();  //editRecord
//         // wrapper.update();
//     });
//     it('should call saveAdditionalRecord() and deleteRecord()', () => {
//         let onClick = jest.fn();
//         act( () => {
//             wrapper = mount( 
//                 <Provider store={store}>
//                     <InnerFormAddMultiple {...props} onClick={onClick()}/>
//                 </Provider >
//             );
//         });
//         act( () => {
//             wrapper.find('Button').simulate('click');
            
//         });
//         wrapper.update();
//         wrapper.find('InnerFormAddMultiple').find('Icon').at(1).prop("onClick")();  //deleteRecord
//         wrapper.update();
//     });
// });
// //(formik.dirty && !formik.errors[name][innerFormName])
// describe("3no placement.Tests for rendering AddMultiple Component- renderForm(ADD_INITIAL)", () => {

//     let props = {
//         name: "nameTest",
//         formName: "home",
//         innerFormName: ["page"],
//         content:{
//             forms:{
//                 nameTest:{viewConentOnly: true},
//                 home:{skipAddInitial: false, viewConentOnly: false},
//                 page:{skipAddInitial : false},
//             },
//             layout:{hideActions: true, hideAddNewBotton: false}
//         },
//         tableRowMapper:() => {return ["one"]},
//         setAllFormData:() => {return {one:"one"}}, 
//         formik:{
//             values:{
//                 nameTest:[{page:{one: "one"}}],
//                 home:[{display:"display"}, {display:"display"}, {display:"display"}, {display:"display"}]
//             },
//             touched:{
//                 nameTest:[{page:{one: "one"}}],
//                 home: "nameTest",
//             },
//             errors:{
//                 nameTest:[{page:{1:{display:"display"}}}],
//             },
//             dirty: true,
//             setTouched: () => {return(4)},
//             setValues:()=> new Promise( (resolve, reject) => {

//                 let name = 'Paul'
       
//                 if (name === 'Paul') {
//                    resolve("Promise resolved successfully");
//                 }
//                 else {
//                    reject(Error("Promise rejected"));
//                 }
//              })
//         },
//         elements:[
//             [{display: "display", placement: "", name: "test"}]
//         ],
//         eee: {nameValuePairs:{nameTest:{page:"homepage"}}},
//         maxAdds :5,
//         tableHeaders:["one"]
//     };

//     let store;
//     let wrapper;
   
//     function createTestStore() {
//       const store = configureStore({reducer});
//       return store;
//     }
//     beforeEach(() => {
//       store = createTestStore();
//     });
  
//     it('should render without crashing', () => {
//         mount( 
//             <Provider store={store}>
//                 <InnerFormAddMultiple {...props}/>
//             </Provider >
//         );
//     });
    
//     it('should pass render snapshot test', () => {
//         const wrapper = shallow(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });

//     it('should pass mount snapshot test', () => {
//         const wrapper = mount(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });
//     it('should call saveAdditionalRecord()', () => {
//         let onClick = jest.fn();
//         act( () => {
//             wrapper = mount( 
//                 <Provider store={store}>
//                     <InnerFormAddMultiple {...props} onClick={onClick()}/>
//                 </Provider >
//             );
//         });
//         act( () => {
//             wrapper.find('Button').simulate('click');
//             wrapper.update();
//         });
//     });
// });
// // // not needed now
// describe("4.Tests for rendering AddMultiple Component- renderForm(ADD_INITIAL)", () => {

//     let props = {
//         name: "nameTest",
//         formName: "home",
//         innerFormName: ["page"],
//         content:{
//             forms:{
//                 nameTest:{viewConentOnly: true},
//                 home:{skipAddInitial: false, viewConentOnly: false}
//             },
//             layout:{hideActions: true, hideAddNewBotton: false}
//         },
//         setAllFormData:() => {return {one:"one"}}, 
//         formik:{
//             values:{
//                 nameTest:[{page:{one: "one"}}],
//                 home:[{display:"display"}]
//             },
//             touched:{
//                 nameTest:{page:{one: "one"}},
//                 home: "nameTest",
//             },
//             errors:{
//                 nameTestt:[{page:{one: "one"}}]
//             },
//             dirty: true,
//             setTouched: () => {return(4)},
//             setValues:()=> new Promise( (resolve, reject) => {

//                 let name = 'Paul'
       
//                 if (name === 'Paul') {
//                    resolve("Promise resolved successfully");
//                 }
//                 else {
//                    reject(Error("Promise rejected"));
//                 }
//              })
//         },
//         elements:[
//             [{display: "display", placement: "test", name: "test"}]
//         ],
//         eee: {nameValuePairs:{nameTest:{page:"homepage"}}},
//         maxAdds :5,
//         tableHeaders:["one"]
//     };

//     let store;
//     let wrapper;
   
//     function createTestStore() {
//       const store = configureStore({reducer});
//       return store;
//     }
//     beforeEach(() => {
//       store = createTestStore();
//     });
  
//     it('should render without crashing', () => {
//         mount( 
//             <Provider store={store}>
//                 <InnerFormAddMultiple {...props}/>
//             </Provider >
//         );
//     });
    
//     it('should pass render snapshot test', () => {
//         const wrapper = shallow(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });

//     it('should pass mount snapshot test', () => {
//         const wrapper = mount(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });

//     it('should call saveAdditionalRecord()', () => {
//         let onClick = jest.fn();
//         mount( 
//             <Provider store={store}>
//                 <InnerFormAddMultiple {...props} onClick={onClick()}/>
//             </Provider >
//         );
//     });
// });
// //call setSkipAndGo
// describe("5.Tests for rendering AddMultiple Component- renderForm(ADD_ADDITIONAL)", () => {

//     let props = {
//         name: "nameTest",
//         formName: "home",
//         innerFormName: ["page"],
//         content:{
//             forms:{
//                 nameTest:{viewConentOnly: true},
//                 home:{skipAddInitial: false, viewConentOnly: false}
//             },
//             layout:{hideActions: true, hideAddNewBotton: false}
//         },
//         setSkipAndGo:((prevSkipAndGo) => {
//             return prevSkipAndGo;
//         }),  
//         setAllFormData:() => {return {one:"one"}}, 
//         formik:{
//             values:{
//                 nameTest:[{page:{one: "one"}}],
//                 home:[{display:"display"}]
//             },
//             touched:{
//                 nameTest:{page:{one: "one"}},
//                 home: "nameTest",
//             },
//             errors:{
//                 nameTest:[{page:{one: "one"}}],
//             },
//             dirty: true,
//             setTouched: () => {return(4)},
//             setValues:()=> new Promise( (resolve, reject) => {
//                 let name = 'Paul'
//                 if (name === 'Paul') {
//                    resolve("Promise resolved successfully");
//                 }
//                 else {
//                    reject(Error("Promise rejected"));
//                 }
//              })
//         },
//         elements:[
//             [{display: "display", placement: "test", name: "test"}]
//         ],
//         eee: {nameValuePairs:{nameTest:{page:"homepage"}}},
//         maxAdds :5,
//         tableHeaders:["one"]
//     };

//     let store;
//     let wrapper;
   
//     function createTestStore() {
//       const store = configureStore({reducer});
//       return store;
//     }
//     beforeEach(() => {
//       store = createTestStore();
//     });
  
//     it('should render without crashing', () => {
//         mount( 
//             <Provider store={store}>
//                 <InnerFormAddMultiple {...props}/>
//             </Provider >
//         );
//     });
    
//     it('should pass render snapshot test', () => {
//         const wrapper = shallow(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });

//     it('should pass mount snapshot test', () => {
//         const wrapper = mount(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });

//     it('should call handleClick()', () => {
//         let onClick = jest.fn();
//         act( () => {
//             wrapper = mount( 
//                 <Provider store={store}>
//                     <InnerFormAddMultiple {...props} onClick={onClick()}/>
//                 </Provider >
//             );
//         });
//         wrapper.find('Button').simulate('click');
//         wrapper.update()
//         wrapper.find('InnerFormAddMultiple').find('Button').at(0).prop("onClick")();  //addRecord
//     });
   
// });
// describe("5.1Tests for rendering AddMultiple Component- renderForm(ADD_ADDITIONAL)", () => {
//     let props = {
//         name: "nameTest",
//         formName: "home",
//         innerFormName: ["page"],
//         content:{
//             forms:{
//                 nameTest:{viewConentOnly: true},
//                 home:{skipAddInitial: false, viewConentOnly: false}
//             },
//             layout:{hideActions: true, hideAddNewBotton: false}
//         },
//         setAllFormData:() => {return {one:"one"}}, 
//         formik:{
//             values:{
//                 nameTest:{page:{one: "one"}},
//                 home:[{display:"display"}]
//             },
//             touched:{
//                 nameTest:{page:{one: "one"}},
//                 home: "nameTest",
//             },
//             errors:{
//                 nameTest:[{page:{one: "one"}}],
//             },
//             dirty: true,
//             setTouched: () => {return(4)},
//             setValues:()=> new Promise( (resolve, reject) => {
//                 let name = 'Paul'
//                 if (name === 'Paul') {
//                    resolve("Promise resolved successfully");
//                 }
//                 else {
//                    reject(Error("Promise rejected"));
//                 }
//              })
//         },
//         elements:[
//             [{display: "display", placement: "test", name: "test"}]
//         ],
//         eee: {nameValuePairs:{nameTest:{page:"homepage"}}},
//         maxAdds :5,
//         tableHeaders:["one"]
//     };

//     let store;
//     let wrapper;
   
//     function createTestStore() {
//       const store = configureStore({reducer});
//       return store;
//     }
//     beforeEach(() => {
//       store = createTestStore();
//     });
  
//     it('should render without crashing', () => {
//         mount( 
//             <Provider store={store}>
//                 <InnerFormAddMultiple {...props}/>
//             </Provider >
//         );
//     });
    
//     it('should pass render snapshot test', () => {
//         const wrapper = shallow(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });

//     it('should pass mount snapshot test', () => {
//         const wrapper = mount(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });

//     it('should call handleClick()', () => {
//         let onClick = jest.fn();
//         act( () => {
//             wrapper = mount( 
//                 <Provider store={store}>
//                     <InnerFormAddMultiple {...props} onClick={onClick()}/>
//                 </Provider >
//             );
//         });
//         wrapper.find('Button').simulate('click', {target:{value: 5}});
//     });
// });
// //actually call addRecord - renderTable!!
// describe("5.2Tests for rendering AddMultiple Component- renderForm(ADD_ADDITIONAL)", () => {

//     let props = {
//         name: "nameTest",
//         formName: "home",
//         innerFormName: ["page"],
//         content:{
//             forms:{
//                 nameTest:{viewConentOnly: true},
//                 home:{skipAddInitial: false, viewConentOnly: false}
//             },
//             layout:{hideActions: true, hideAddNewBotton: false}
//         },
//         setAllFormData:() => {return {one:"one"}}, 
//         formik:{
//             values:{
//                 nameTest:[{page:{one: "one"}}],
//                 home:[{display:"display"}]
//             },
//             touched:{
//                 nameTest:[{page:{one: "one"}}],
//                 homee: "nameTest",
//             },
//             errors:{
//                 nameTest:{page:{one: "one"}},
//             },
//             dirty: true,
//             setTouched: () => {return(4)},
//             setValues:()=> new Promise( (resolve, reject) => {
//                 let name = 'Paul'
//                 if (name === 'Paul') {
//                    resolve("Promise resolved successfully");
//                 }
//                 else {
//                    reject(Error("Promise rejected"));
//                 }
//              })
//         },
//         elements:[
//             [{display: "display", placement: "test", name: "test"}]
//         ],
//         eee: {nameValuePairs:{nameTest:{page:"homepage"}}},
//         tableHeaders:["one"]
//     };

//     let store;
//     let wrapper;
   
//     function createTestStore() {
//       const store = configureStore({reducer});
//       return store;
//     }
//     beforeEach(() => {
//       store = createTestStore();
//     });
  
//     it('should render without crashing', () => {
//         mount( 
//             <Provider store={store}>
//                 <InnerFormAddMultiple {...props}/>
//             </Provider >
//         );
//     });
    
//     it('should pass render snapshot test', () => {
//         const wrapper = shallow(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });

//     it('should pass mount snapshot test', () => {
//         const wrapper = mount(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });

//     it('should call handleClick()', () => {
//         let onClick =  jest.fn();
//         act( () => {
//             wrapper = mount( 
//                 <Provider store={store}>
//                     <InnerFormAddMultiple {...props} onClick={onClick()}/>
//                 </Provider >
//             );
//             wrapper.find('Button').simulate('click');
//         });
//     });
//     it('should call', () => {
//         wrapper = mount( 
//             <Provider store={store}>
//                 <InnerFormAddMultiple {...props}/>
//             </Provider >
//         );
//     });
//  });
//  describe("5.2.Tests for rendering AddMultiple Component- renderForm(ADD_ADDITIONAL)", () => {

//     let props = {
//         name: "nameTest",
//         formName: "home",
//         innerFormName: ["page"],
//         content:{
//             forms:{
//                 nameTest:{viewConentOnly: true},
//                 home:{skipAddInitial: false, viewConentOnly: false}
//             },
//             layout:{hideActions: true, hideAddNewBotton: false}
//         },
//         setAllFormData:() => {return {one:"one"}}, 
//         formik:{
//             values:{
//                 nameTest:[{page:[{1: "one"}]}],
//                 home:[{display:"display"}]
//             },
//             touched:{
//                 nameTest:[{page:{one: "one"}}],
//                 homee: "nameTest",
//             },
//             errors:{
//                 nameTest:[{page:[{1: "one"}]}],
//             },
//             dirty: true,
//             setTouched: () => {return(4)},
//             setValues:()=> new Promise( (resolve, reject) => {
//                 let name = 'Paul'
//                 if (name === 'Paul') {
//                    resolve("Promise resolved successfully");
//                 }
//                 else {
//                    reject(Error("Promise rejected"));
//                 }
//              })
//         },
//         elements:[
//             [{display: "display", placement: "test", name: "test"}]
//         ],
//         eee: {nameValuePairs:{nameTest:{page:"homepage"}}},
//         tableHeaders:["one"]
//     };

//     let store;
//     let wrapper;
   
//     function createTestStore() {
//       const store = configureStore({reducer});
//       return store;
//     }
//     beforeEach(() => {
//       store = createTestStore();
//     });
  
//     it('should render without crashing', () => {
//         mount( 
//             <Provider store={store}>
//                 <InnerFormAddMultiple {...props}/>
//             </Provider >
//         );
//     });
    
//     it('should pass render snapshot test', () => {
//         const wrapper = shallow(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });

//     it('should pass mount snapshot test', () => {
//         const wrapper = mount(
//             <Provider store={store}>
//               <InnerFormAddMultiple  {...props} />
//             </Provider >
//         );
//         expect(wrapper).toMatchSnapshot();
//     });

//     it('should call handleClick()', () => {
//         let onClick =  jest.fn();
//         act( () => {
//             wrapper = mount( 
//                 <Provider store={store}>
//                     <InnerFormAddMultiple {...props} onClick={onClick()}/>
//                 </Provider >
//             );
//             wrapper.find('Button').simulate('click');
//         });
//     });
//     it('should call', () => {
//         wrapper = mount( 
//             <Provider store={store}>
//                 <InnerFormAddMultiple {...props}/>
//             </Provider >
//         );
//     });
//  });

