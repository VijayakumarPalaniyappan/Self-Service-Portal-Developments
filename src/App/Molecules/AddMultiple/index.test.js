import React from 'react'

import { configure, shallow, mount} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import AddMultiple from './index';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import reducer from '../../../Store/Slices/reducer';
import { act } from 'react-dom/test-utils';
configure({ adapter: new Adapter() });

describe("1.Tests for rendering AddMultiple Component- renderTable(VIEW_ALL)", () => {

    let props = {
        name: "nameTest",
        formName: "home",
        content:{
            forms:{
                nameTest:{viewConentOnly: true},
                home:{skipAddInitial: false, viewConentOnly: true}
            },
            layout:{hideActions: true, hideAddNewBotton: false}
        },
        tableRowMapper:() => {return ["one"]},
        setAllFormData:() => {return {one:"one"}}, 
        setSkipAndGo:(() => {}),
        formik:{
            values:{
                nameTest:[{one: "one"}],
                home:[{display:"display"}]
            },
            touched:{
                nameTest:{one: "one"},
                home: "nameTest",
            },
            errors:{
                nameTest:[{one: "one"}]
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
        eee: {nameValuePairs:{nameTest: ["test"]}},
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
                <AddMultiple {...props}/>
            </Provider >
        );
    });
    
    it('should pass render snapshot test', () => {
        const wrapper = shallow(
            <Provider store={store}>
              <AddMultiple  {...props} />
            </Provider >
        );
        expect(wrapper).toMatchSnapshot();
    });

    it('should pass mount snapshot test', () => {
        const wrapper = mount(
            <Provider store={store}>
              <AddMultiple  {...props} />
            </Provider >
        );
        expect(wrapper).toMatchSnapshot();
    });

    it('should call addRecord()', () => {
        let onClick = () =>{props.setSkipAndGo()};
        act( () => {
            wrapper = mount( 
                <Provider store={store}>
                    <AddMultiple {...props} onClick={onClick()}/>
                </Provider >
            );
        });
        //wrapper.find('AddMultiple').props().setSkipAndGo()
        wrapper.find('Button').simulate('click');
    });
});

describe("2.Tests - renderTable(VIEW_ALL)!content.layout.hideActions", () => {
    let props = {
        name: "nameTest",
        formName: "home",
        content:{
            forms:{
                nameTest:{viewConentOnly: true},
                home:{skipAddInitial: false, viewConentOnly: true}
            },
            layout:{hideActionss: true, hideAddNewBotton: false}
        },
        tableRowMapper:() => {return ["one"]},
        setAllFormData:() => {return {one:"one"}}, 
        setSkipAndGo:(() => {}),
        formik:{
            values:{
                nameTest:[{one: "one"}],
                home:[{display:"display"}]
            },
            touched:{
                nameTesta:{one: "one"},
                home: "nameTest",
            },
            errors:{
                nameTest:[{one: "one"}]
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
        eee: {nameValuePairs:{nameTest: ["test"]}},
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
                <AddMultiple {...props}/>
            </Provider >
        );
    });
    
    it('should pass render snapshot test', () => {
        const wrapper = shallow(
            <Provider store={store}>
              <AddMultiple  {...props} />
            </Provider >
        );
        expect(wrapper).toMatchSnapshot();
    });

    it('should pass mount snapshot test', () => {
        const wrapper = mount(
            <Provider store={store}>
              <AddMultiple  {...props} />
            </Provider >
        );
        expect(wrapper).toMatchSnapshot();
    });
});
describe("2.2 Tests - renderTable(VIEW_ALL)!content.layout.hideActions-Object.keys(formikTouched)", () => {
    let props = {
        name: "nameTest",
        formName: "home",
        content:{
            forms:{
                nameTest:{viewConentOnly: true},
                home:{skipAddInitial: true, viewConentOnly: true}
            },
            layout:{hideActionss: true, hideAddNewBotton: false}
        },
        tableRowMapper:() => {return ["one"]},
        setAllFormData:() => {return {one:"one"}}, 
        setSkipAndGo:(() => {}),
        formik:{
            values:{
                nameTest:[{one: "one"}],
                home:[{display:"display"}]
            },
            touched:{
                nameTest:{one: "one"},
                home: "nameTest",
            },
            errors:{
                nameTest:[{one: "one"}]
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
        eee: {nameValuePairs:{nameTest: ["test"]}},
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
                <AddMultiple {...props}/>
            </Provider >
        );
    });
    
    it('should pass render snapshot test', () => {
        const wrapper = shallow(
            <Provider store={store}>
              <AddMultiple  {...props} />
            </Provider >
        );
        expect(wrapper).toMatchSnapshot();
    });

    it('should pass mount snapshot test', () => {
        const wrapper = mount(
            <Provider store={store}>
              <AddMultiple  {...props} />
            </Provider >
        );
        expect(wrapper).toMatchSnapshot();
    });
    it('should call editRecord()', async() => {
        let onClick = jest.fn();
            wrapper = mount( 
                <Provider store={store}>
                    <AddMultiple {...props} 
                        icon={['fas', 'pen']}  
                        className="action mr-2"
                        onClick={onClick()}
                        data-testid="test"/>
                </Provider >, {attachTo: document.body}
            );
        wrapper.find('AddMultiple').find('Table').find('Icon').at(0).prop("onClick")();
        wrapper.find('AddMultiple').find('Table').find('Icon').at(1).prop("onClick")();
        wrapper.update()
    });
    
});
describe("2.3 Tests - renderTable(VIEW_ALL)!content.layout.hideActions-skipAddInitial:false", () => {
    // call saveEditRecord, cancelEditRecord
    let props = {
        name: "nameTest",
        formName: "home",
        content:{
            forms:{
                nameTest:{viewConentOnly: true},
                home:{skipAddInitial: false, viewConentOnly: false}
            },
            layout:{hideActionss: true, hideAddNewBotton: false}
        },
        tableRowMapper:() => {return ["one"]},
        setAllFormData:() => {return {one:"one"}}, 
        setSkipAndGo:(() => {}),
        formik:{
            values:{
                nameTest:[{one: "one"}],
                home:[{display:"display"}]
            },
            touched:{
                nameTest:{one: "one"},
                home: "nameTest",
            },
            errors:{
                nameTest:[{one: "one"}]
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
        eee: {nameValuePairs:{nameTest: ["test"]}},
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
                <AddMultiple {...props}/>
            </Provider >
        );
    });
    
    it('should pass render snapshot test', () => {
        const wrapper = shallow(
            <Provider store={store}>
              <AddMultiple  {...props} />
            </Provider >
        );
        expect(wrapper).toMatchSnapshot();
    });

    it('should pass mount snapshot test', () => {
        const wrapper = mount(
            <Provider store={store}>
              <AddMultiple  {...props} />
            </Provider >
        );
        expect(wrapper).toMatchSnapshot();
    });
    it('should call editRecord()', () => {
        let onClick = jest.fn();
        //act( () => {
            wrapper = mount( 
                <Provider store={store}>
                    <AddMultiple {...props} onClick={onClick()} />
                    </Provider >//, {attachTo: document.body}
            );
        //});
        console.log(wrapper.debug());
        wrapper.find('AddMultiple').find('Table').find('Icon').at(0).prop("onClick")(); //edit
        //wrapper.find('AddMultiple').find('Table').find('Icon').at(1).prop("onClick")(); //delete
        wrapper.update();
        console.log(wrapper.debug());
        wrapper.find('Button').at(0).simulate('click');  //saveEditedRecord
        wrapper.find('Button').at(1).simulate('click');  //cancelEditRecord

    });
    it('should call deleteRecord()', () => {
        let onClick = jest.fn();
        //act( () => {
            wrapper = mount( 
                <Provider store={store}>
                    <AddMultiple {...props} onClick={onClick()} />
                    </Provider >//, {attachTo: document.body}
            );
        //});
        console.log(wrapper.debug());
        //wrapper.find('AddMultiple').find('Table').find('Icon').at(0).prop("onClick")(); //edit
        wrapper.find('AddMultiple').find('Table').find('Icon').at(1).prop("onClick")(); //delete
        wrapper.update();
        console.log(wrapper.debug());
    });
});
describe("2.3.1 Tests - renderTable(VIEW_ALL)!content.layout.hideActions-skipAddInitial:false", () => {
    // call saveEditRecord, cancelEditRecord
    let props = {
        name: "nameTest",
        formName: "home",
        content:{
            forms:{
                nameTest:{viewConentOnly: true},
                home:{skipAddInitial: false, viewConentOnly: false}
            },
            layout:{hideActionss: true, hideAddNewBotton: false}
        },
        tableRowMapper:() => {return ["one"]},
        setAllFormData:() => {return {one:"one"}}, 
        setSkipAndGo:(() => {}),
        formik:{
            values:{
                nameTest:[{one: "one"}],
                home:[{display:"display"}]
            },
            touched:{
                nameTest:{one: "one"},
                home: "nameTest",
            },
            errors:{
                nameTestt:[]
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
        eee: {nameValuePairs:{nameTest: ["test"]}},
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
                <AddMultiple {...props}/>
            </Provider >
        );
    });
    
    it('should pass render snapshot test', () => {
        const wrapper = shallow(
            <Provider store={store}>
              <AddMultiple  {...props} />
            </Provider >
        );
        expect(wrapper).toMatchSnapshot();
    });

    it('should pass mount snapshot test', () => {
        const wrapper = mount(
            <Provider store={store}>
              <AddMultiple  {...props} />
            </Provider >
        );
        expect(wrapper).toMatchSnapshot();
    });
    it('should call editRecord()', () => {
        let onClick = jest.fn();
        //act( () => {
            wrapper = mount( 
                <Provider store={store}>
                    <AddMultiple {...props} onClick={onClick()} />
                    </Provider >//, {attachTo: document.body}
            );
        //});
        console.log(wrapper.debug());
        wrapper.find('AddMultiple').find('Table').find('Icon').at(0).prop("onClick")(); //edit
        //wrapper.find('AddMultiple').find('Table').find('Icon').at(1).prop("onClick")(); //delete
        wrapper.update();
        console.log(wrapper.debug());
        wrapper.find('Button').at(0).simulate('click');  //saveEditedRecord

    });
    it('should call deleteRecord()', () => {
        let onClick = jest.fn();
        //act( () => {
            wrapper = mount( 
                <Provider store={store}>
                    <AddMultiple {...props} onClick={onClick()} />
                    </Provider >//, {attachTo: document.body}
            );
        //});
        console.log(wrapper.debug());
        wrapper.find('AddMultiple').find('Table').find('Icon').at(1).prop("onClick")(); //delete
        wrapper.update();
        console.log(wrapper.debug());
    });
});
describe("2.4 Tests - renderTable(VIEW_ALL)!content.layout.hideActions-skipAddInitial:true", () => {
    let props = {
        name: "nameTest",
        formName: "home",
        content:{
            forms:{
                nameTest:{viewConentOnly: true},
                home:{skipAddInitial: true, viewConentOnly: false}
            },
            layout:{hideActionss: true, hideAddNewBotton: false}
        },
        tableRowMapper:() => {return ["one"]},
        setAllFormData:() => {return ["one"]},
        setSkipAndGo:(() => {}),
        formik:{
            values:{
                nameTest:[{one: "one"}],
                home:[{display:"display"}]
            },
            touched:{
                nameTest:{one: "one"},
                home: "nameTest",
            },
            errors:{
                nameTest:[{one: "one"}]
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
        eee: {nameValuePairs:{nameTest: ["test"]}},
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
                <AddMultiple {...props}/>
            </Provider >
        );
    });
    
    it('should pass render snapshot test', () => {
        const wrapper = shallow(
            <Provider store={store}>
              <AddMultiple  {...props} />
            </Provider >
        );
        expect(wrapper).toMatchSnapshot();
    });

    it('should pass mount snapshot test', () => {
        const wrapper = mount(
            <Provider store={store}>
              <AddMultiple  {...props} />
            </Provider >
        );
        expect(wrapper).toMatchSnapshot();
    });
    it('should call editRecord()', () => {
        let onClick = jest.fn();
            wrapper = mount( 
                <Provider store={store}>
                    <AddMultiple {...props} onClick={onClick()}/>
                </Provider >
            );
       // });
        //console.log(wrapper.debug());
        act( () => {

        wrapper.find('AddMultiple').find('Table').find('Icon').at(0).prop("onClick")();  //editRecord
        wrapper.find('AddMultiple').find('Table').find('Icon').at(1).prop("onClick")();  //deleteRecord
        wrapper.update();
        //console.log(wrapper.debug());
        });
        //expect(wrapper).toMatchSnapshot();
       
        console.log('**************should call onEdit')
    });
});
describe("2.5 Tests - renderTable(VIEW_ALL)!content.layout.hideActions-skipAddInitial:true", () => {
    let props = {
        name: "nameTest",
        formName: "home",
        content:{
            forms:{
                nameTest:{viewConentOnly: true},
                home:{skipAddInitial: false, viewConentOnly: false}
            },
            layout:{hideActionss: true, hideAddNewBotton: false}
        },
        tableRowMapper:() => {return ["one"]},
        setAllFormData:() => {return ["one"]},
        setSkipAndGo:(() => {}),
        formik:{
            values:{
                nameTest:[{one: "one"}],
                home:[{display:"display"}]
            },
            touched:{
                nameTest:{one: "one"},
                home: "nameTest",
            },
            errors:{
                nameTest:[{one: "one"}]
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
        eee: {nameValuePairs:{nameTest: ["test"]}},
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
                <AddMultiple {...props}/>
            </Provider >
        );
    });
    
    it('should pass render snapshot test', () => {
        const wrapper = shallow(
            <Provider store={store}>
              <AddMultiple  {...props} />
            </Provider >
        );
        expect(wrapper).toMatchSnapshot();
    });

    it('should pass mount snapshot test', () => {
        const wrapper = mount(
            <Provider store={store}>
              <AddMultiple  {...props} />
            </Provider >
        );
        expect(wrapper).toMatchSnapshot();
    });
    it('should call editRecord()', () => {
        let onClick = jest.fn();
            wrapper = mount( 
                <Provider store={store}>
                    <AddMultiple {...props} onClick={onClick()}/>
                </Provider >
            );
       // });
        //console.log(wrapper.debug());
        act( () => {

        wrapper.find('AddMultiple').find('Table').find('Icon').at(0).prop("onClick")();  //editRecord
        wrapper.find('AddMultiple').find('Table').find('Icon').at(1).prop("onClick")();  //deleteRecord
        wrapper.update();
        //console.log(wrapper.debug());
        });
        //expect(wrapper).toMatchSnapshot();
       
        console.log('**************should call onEdit')
    });
});

describe("3.Tests for rendering AddMultiple Component- renderForm(ADD_INITIAL)", () => {

    let props = {
        name: "nameTest",
        formName: "home",
        content:{
            forms:{
                nameTest:{viewConentOnly: true},
                home:{skipAddInitial: false, viewConentOnly: false}
            },
            layout:{hideActions: true, hideAddNewBotton: false}
        },
        //tableRowMapper:() => {return ["one"]},
        //setSkipAndGo:(() => {}),
        setAllFormData:() => {return {one:"one"}}, 
        formik:{
            values:{
                nameTestt:[{one: "one"}],
                home:[{display:"display"}]
            },
            touched:{
                nameTest:{one: "one"},
                home: "nameTest",
            },
            errors:{
                nameTest:[{one: "one"}]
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
        eee: {nameValuePairs:{nameTest: ["test"]}},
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
                <AddMultiple {...props}/>
            </Provider >
        );
    });
    
    it('should pass render snapshot test', () => {
        const wrapper = shallow(
            <Provider store={store}>
              <AddMultiple  {...props} />
            </Provider >
        );
        expect(wrapper).toMatchSnapshot();
    });

    it('should pass mount snapshot test', () => {
        const wrapper = mount(
            <Provider store={store}>
              <AddMultiple  {...props} />
            </Provider >
        );
        expect(wrapper).toMatchSnapshot();
    });
    it('should call saveAdditionalRecord()', () => {
        let onClick = jest.fn();
        act( () => {
            wrapper = mount( 
                <Provider store={store}>
                    <AddMultiple {...props} onClick={onClick()}/>
                </Provider >
            );
        });
        //console.log(wrapper.debug())
        wrapper.find('Button').simulate('click');
    });
   
});

describe("4.Tests for rendering AddMultiple Component- renderForm(ADD_INITIAL)", () => {

    let props = {
        name: "nameTest",
        formName: "home",
        content:{
            forms:{
                nameTest:{viewConentOnly: true},
                home:{skipAddInitial: false, viewConentOnly: false}
            },
            layout:{hideActions: true, hideAddNewBotton: false}
        },
        setAllFormData:() => {return {one:"one"}}, 
        formik:{
            values:{
                nameTestt:[{one: "one"}],
                home:[{display:"display"}]
            },
            touched:{
                nameTest:{one: "one"},
                home: "nameTest",
            },
            errors:{
                nameTestt:[{one: "one"}]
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
        eee: {nameValuePairs:{nameTest: ["test"]}},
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
                <AddMultiple {...props}/>
            </Provider >
        );
    });
    
    it('should pass render snapshot test', () => {
        const wrapper = shallow(
            <Provider store={store}>
              <AddMultiple  {...props} />
            </Provider >
        );
        expect(wrapper).toMatchSnapshot();
    });

    it('should pass mount snapshot test', () => {
        const wrapper = mount(
            <Provider store={store}>
              <AddMultiple  {...props} />
            </Provider >
        );
        expect(wrapper).toMatchSnapshot();
    });

    it('should call saveAdditionalRecord()', () => {
        let onClick = jest.fn();
        wrapper = mount( 
            <Provider store={store}>
                <AddMultiple {...props} onClick={onClick()}/>
            </Provider >
        );
        //console.log(wrapper.debug())
        //wrapper.find('Button').simulate('click');
    });
});
//call setSkipAndGo
describe("5.Tests for rendering AddMultiple Component- renderForm(ADD_ADDITIONAL)", () => {

    let props = {
        name: "nameTest",
        formName: "home",
        content:{
            forms:{
                nameTest:{viewConentOnly: true},
                home:{skipAddInitial: false, viewConentOnly: false}
            },
            layout:{hideActions: true, hideAddNewBotton: false}
        },
        //tableRowMapper:() => {return ["one"]},
        setSkipAndGo:((prevSkipAndGo) => {
            return prevSkipAndGo;
          }),  
        setAllFormData:() => {return {one:"one"}}, 
        formik:{
            values:{
                nameTest:[{one: "one"}],
                home:[{display:"display"}]
            },
            touched:{
                nameTest:{one: "one"},
                home: "nameTest",
            },
            errors:{
                nameTestt:[{one: "one"}]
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
        eee: {nameValuePairs:{nameTest: ["test"]}},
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
                <AddMultiple {...props}/>
            </Provider >
        );
    });
    
    it('should pass render snapshot test', () => {
        const wrapper = shallow(
            <Provider store={store}>
              <AddMultiple  {...props} />
            </Provider >
        );
        expect(wrapper).toMatchSnapshot();
    });

    it('should pass mount snapshot test', () => {
        const wrapper = mount(
            <Provider store={store}>
              <AddMultiple  {...props} />
            </Provider >
        );
        expect(wrapper).toMatchSnapshot();
    });

    it('should call handleClick()', () => {
        let onClick = jest.fn();
        act( () => {
            wrapper = mount( 
                <Provider store={store}>
                    <AddMultiple {...props} onClick={onClick()}/>
                </Provider >
            );
        });
        wrapper.find('Button').simulate('click');
        wrapper.update()
        wrapper.find('FormPanel').find('Button').at(0).prop("onClick")();  //saveAdditionalRecord
        wrapper.find('FormPanel').find('Button').at(1).prop("onClick")();  //cancelAdditionalRecord
    });
});
describe("5.1Tests for rendering AddMultiple Component- renderForm(ADD_ADDITIONAL)", () => {

    let props = {
        name: "nameTest",
        formName: "home",
        content:{
            forms:{
                nameTest:{viewConentOnly: true},
                home:{skipAddInitial: false, viewConentOnly: false}
            },
            layout:{hideActions: true, hideAddNewBotton: false}
        },
        //tableRowMapper:() => {return ["one"]},
        setAllFormData:() => {return {one:"one"}}, 
        //setSkipAndGo:(() => {}),
        formik:{
            values:{
                nameTest:[{one: "one"}],
                home:[{display:"display"}]
            },
            touched:{
                nameTesta:{one: "one"},
                home: "nameTest",
            },
            errors:{
                nameTestt:[{one: "one"}]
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
        eee: {nameValuePairs:{nameTest: ["test"]}},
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
                <AddMultiple {...props}/>
            </Provider >
        );
    });
    
    it('should pass render snapshot test', () => {
        const wrapper = shallow(
            <Provider store={store}>
              <AddMultiple  {...props} />
            </Provider >
        );
        expect(wrapper).toMatchSnapshot();
    });

    it('should pass mount snapshot test', () => {
        const wrapper = mount(
            <Provider store={store}>
              <AddMultiple  {...props} />
            </Provider >
        );
        expect(wrapper).toMatchSnapshot();
    });

    it('should call handleClick()', () => {
        let onClick = jest.fn();
        act( () => {
            wrapper = mount( 
                <Provider store={store}>
                    <AddMultiple {...props} onClick={onClick()}/>
                </Provider >
            );
        });
        wrapper.find('Button').simulate('click', {target:{value: 5}});
    });
});
//actually call addRecord - renderTable!!
describe("5.2Tests for rendering AddMultiple Component- renderForm(ADD_ADDITIONAL)", () => {

    let props = {
        name: "nameTest",
        formName: "home",
        content:{
            forms:{
                nameTest:{viewConentOnly: true},
                home:{skipAddInitial: false, viewConentOnly: false}
            },
            layout:{hideActions: true, hideAddNewBotton: false}
        },
        setAllFormData:() => {return {one:"one"}}, 
       
        formik:{
            values:{
                nameTestt:[{one: "one"}],
                home:[{display:"display"}]
            },
            touched:{
                nameTesta:{one: "one"},
                homee: "nameTest",
            },
            errors:{
                nameTestt:[{one: "one"}]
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
        eee: {nameValuePairs:{nameTest: ["test"]}},
        //maxAdds :5,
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
                <AddMultiple {...props}/>
            </Provider >
        );
    });
    
    it('should pass render snapshot test', () => {
        const wrapper = shallow(
            <Provider store={store}>
              <AddMultiple  {...props} />
            </Provider >
        );
        expect(wrapper).toMatchSnapshot();
    });

    it('should pass mount snapshot test', () => {
        const wrapper = mount(
            <Provider store={store}>
              <AddMultiple  {...props} />
            </Provider >
        );
        expect(wrapper).toMatchSnapshot();
    });

    it('should call handleClick()', () => {
        //let onClick = jest.fn(props.setSkipAndGo());
        let onClick =  jest.fn();
        act( () => {
            wrapper = mount( 
                <Provider store={store}>
                    <AddMultiple {...props} onClick={onClick()}/>
                </Provider >
            );
            wrapper.find('Button').simulate('click');
        });
    });
    it('should call', () => {
        wrapper = mount( 
            <Provider store={store}>
                <AddMultiple {...props}/>
            </Provider >
        );
    });
});

