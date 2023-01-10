import React from 'react';
import { configure, mount} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import ViewListCard from './index';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import reducer from '../../../Store/Slices/reducer';
import { fireEvent, render } from '@testing-library/react';
configure({ adapter: new Adapter() });

let props;
let wrapper;


describe("Tests for rendering ViewListCard Component-2", () => {
  let store;
  function createTestStore() {
      const store = configureStore({reducer});
      return store;
    }
    beforeEach(() => {
      store = createTestStore();
      jest.resetModules();
    });   
  it('props.element.title === "contractAndLoan"', () => {
    props  = require('./test.helper-contractAndLoan.json');
    wrapper = mount(  
      <Provider store={store}>
        <ViewListCard {...props} />
      </Provider>
    );
  });
});

describe("Tests for rendering ViewListCard Component-3", () => {
  it('props.element.title === "billDescInformation"', () => {
    props  = require('./test.helper-billDescInformation.json');
    wrapper = mount(  
      <ViewListCard {...props} />
    );
  });
});

describe("Tests for rendering ViewListCard Component-1- /Render ViewListCard's Header", () => {
  let store;
  function createTestStore() {
      const store = configureStore({reducer});
      return store;
    }
    beforeEach(() => {
      store = createTestStore();
      jest.resetModules();
    });   
  it('props.element.title === "prodAndCoverage"', () => {
    let someFakeEventObject = {"test":"done"};
    let onClick = jest.fn(()=>someFakeEventObject);
    props  = require('./test.helper.json');

    wrapper = mount(  
      <Provider store={store}>
        <ViewListCard {...props} onClick={onClick()}/>
      </Provider>
    );

    let caretDown = wrapper.find('.caret-prod');
    let len = caretDown.length;
    console.log(len)
    let i;
    for (i = 0; i < len; i++) {
      caretDown.at(0).simulate('click');
    }
    expect(onClick).toBeCalled();
  });
});

describe("Tests for rendering ViewListCard Component-1- /Render ViewListCard's Header, col.elementor", () => {
  let store;
  function createTestStore() {
      const store = configureStore({reducer});
      return store;
    }
    beforeEach(() => {
      store = createTestStore();
      jest.resetModules();
    });   
  it('props.element.title === "prodAndCoverage"', () => {
    let someFakeEventObject = {"test":"done"};
    let onClick = jest.fn(()=>someFakeEventObject);
    props  = require('./test.helpe-col-elementor.json');

    wrapper = mount(  
      <Provider store={store}>
        <ViewListCard {...props} onClick={onClick()}/>
      </Provider>
    );

    let caretDown = wrapper.find('.caret-prod');
    let len = caretDown.length;
    let i;
    for (i = 0; i < len; i++) {
      caretDown.at(0).simulate('click');
    }
    expect(onClick).toBeCalled();
  });
});
describe("Tests for rendering ViewListCard Component-1- /Render ViewListCard's Header, no col.html", () => {
  let store;
  function createTestStore() {
      const store = configureStore({reducer});
      return store;
    }
    beforeEach(() => {
      store = createTestStore();
      jest.resetModules();
    });   
  it('props.element.title === "prodAndCoverage"', () => {
    let someFakeEventObject = {"test":"done"};
    let onClick = jest.fn(()=>someFakeEventObject);
    props  = require('./test.helpe-col-html.json');

    wrapper = mount(  
      <Provider store={store}>
        <ViewListCard {...props} onClick={onClick()}/>
      </Provider> 
    );

    let caretDown = wrapper.find('.caret-prod');
    let len = caretDown.length;
    let i;
    for (i = 0; i < len; i++) {
      caretDown.at(0).simulate('click');
    }
    expect(onClick).toBeCalled();
  });
});
describe("Tests for rendering ViewListCard Component-third- /Render ViewListCard's Header, html", () => {
  let store;
  function createTestStore() {
      const store = configureStore({reducer});
      return store;
    }
    beforeEach(() => {
      store = createTestStore();
      jest.resetModules();
    });   
  it('props.element.title === "prodAndCoverage"', () => {
    let someFakeEventObject = {"test":"done"};
    let onClick = jest.fn(()=>someFakeEventObject);
    props  = require('./test.helper-third-billDescInformation-html.json');

    wrapper = mount(  
      <Provider store={store}>
        <ViewListCard {...props} onClick={onClick()}/>
      </Provider>
    );

    let caretDown = wrapper.find('.caret-prod');
    let len = caretDown.length;
    console.log(len)
    let i;
    for (i = 0; i < len; i++) {
      caretDown.at(0).simulate('click');
    }
    expect(onClick).toBeCalled();
  });
});
describe("Tests for rendering ViewListCard Component-third- /Render ViewListCard's Header, elementor", () => {
  let store;
  function createTestStore() {
      const store = configureStore({reducer});
      return store;
    }
    beforeEach(() => {
      store = createTestStore();
      jest.resetModules();
    });   
  it('props.element.title === "prodAndCoverage"', () => {
    let someFakeEventObject = {"test":"done"};
    let onClick = jest.fn(()=>someFakeEventObject);
    props  = require('./test.helper-third-billDescInformation-elementor.json');

    wrapper = mount(  
      <Provider store={store}>
        <ViewListCard {...props} onClick={onClick()}/>
      </Provider>
    );

    let caretDown = wrapper.find('.caret-prod');
    let len = caretDown.length;
    let i;
    for (i = 0; i < len; i++) {
      caretDown.at(0).simulate('click');
    }
    expect(onClick).toBeCalled();
  });
});
describe("Tests for rendering ViewListCard Component-last- /Render ViewListCard's Header, no col.elementor-sec-level", () => {
  let store;
  function createTestStore() {
      const store = configureStore({reducer});
      return store;
    }
    beforeEach(() => {
      store = createTestStore();
      jest.resetModules();
    });   
  it('props.element.title === "prodAndCoverage"', () => {
    let someFakeEventObject = {"test":"done"};
    let onClick = jest.fn(()=>someFakeEventObject);
    props  = require('./test.helper-final-billDescInformation-elementor.json');

    wrapper = mount(  
      <Provider store={store}>
        <ViewListCard {...props} onClick={onClick()}/>
      </Provider>
    );

    let caretDown = wrapper.find('.caret-prod');
    let len = caretDown.length;
    let i;
    for (i = 0; i < len; i++) {
      caretDown.at(0).simulate('click');
    }
    expect(onClick).toBeCalled();
  });
});
describe("Tests for rendering ViewListCard Component-last- /Render ViewListCard's Header, no col.html-sec-level", () => {
  let store;
  function createTestStore() {
      const store = configureStore({reducer});
      return store;
    }
    beforeEach(() => {
      store = createTestStore();
      jest.resetModules();
    });   

  it('props.element.title === "prodAndCoverage"', () => {
    let someFakeEventObject = {"test":"done"};
    let onClick = jest.fn(()=>someFakeEventObject);
    props  = require('./test.helper-final-billDescInformation-html.json');

    wrapper = mount(  
      <Provider store={store}>
        <ViewListCard {...props} onClick={onClick()}/>
      </Provider>
    );

    let caretDown = wrapper.find('.caret-prod');
    let len = caretDown.length;
    let i;
    for (i = 0; i < len; i++) {
      caretDown.at(0).simulate('click');
    }
    expect(onClick).toBeCalled();
  });
});
describe("Tests for rendering ViewListCard Component-last- /Render ViewListCard's Header, sec-level", () => {
  let store;
  function createTestStore() {
      const store = configureStore({reducer});
      return store;
    }
    beforeEach(() => {
      store = createTestStore();
      jest.resetModules();
    });   

  it('props.element.title === "prodAndCoverage"', () => {
    let someFakeEventObject = {"test":"done"};
    let onClick = jest.fn(()=>someFakeEventObject);
    props  = require('./test.helper-billDescInformation.json');

    wrapper = mount(  
      <Provider store={store}>
        <ViewListCard {...props} onClick={onClick()}/>
      </Provider>
    );

    let caretDown = wrapper.find('.caret-prod');
    let len = caretDown.length;
    let i;
    for (i = 0; i < len; i++) {
      caretDown.at(0).simulate('click');
    }
    expect(onClick).toBeCalled();
  });
});

describe("ViewListCard - coverageListener-Event Handler /document.getElementsByClassName('caret-prod2')", () => {
  let store;
  function createTestStore() {
      const store = configureStore({reducer});
      return store;
    }
    beforeEach(() => {
      store = createTestStore();
      jest.resetModules();
    });   
 
  it('props.element.title === "prodAndCoverage2"', () => {
    props = require('./test.helper.json');
    props.onclick =  jest.fn();
    props.onClick =  jest.fn(() => {});
    let handleclick = jest.fn();
    let {container} = render(  
      <Provider store={store}>
        <ViewListCard {...props}  onclick={handleclick()}/>
      </Provider>, {attachTo: document.body} 
    );
    expect(container.getElementsByClassName('caret-prod').length).toBe(3);
    fireEvent.click(container.getElementsByClassName('caret-prod')[0]);
    expect(handleclick).toBeCalled();
  });
});
describe("ViewListCard - contractAndLoan-Event Handler /document.getElementsByClassName('caret-prod2')2", () => {
  let store;
  function createTestStore() {
      const store = configureStore({reducer});
      return store;
    }
    beforeEach(() => {
      store = createTestStore();
      jest.resetModules();
    });   
 
  it('props.element.title === "prodAndCoverage2"', () => {
    props  = require('./test.helper-contractAndLoan.json');
    props.onclick =  jest.fn();
    props.onClick =  jest.fn(() => {});
    let handleclick = jest.fn();
    let {container} = render(  
      <Provider store={store}>
        <ViewListCard {...props}  onclick={handleclick()}/>
      </Provider>, {attachTo: document.body} 
    );
    expect(container.getElementsByClassName('caret-prod').length).toBe(3);
    fireEvent.click(container.getElementsByClassName('caret-prod')[0]);
    expect(handleclick).toBeCalled();
  });
});
describe("Tests for ViewListCard - event handler- /document.getElementsByClassName('child-caret-prod')", () => {
  let store;
  function createTestStore() {
      const store = configureStore({reducer});
      return store;
    }
    beforeEach(() => {
      store = createTestStore();
      jest.resetModules();
    });   
 
  it('props.element.title === "prodAndCoverage2"', () => {
    props = require('./test.helper-child-caret-prod.json');
    props.onclick =  jest.fn();
    props.onClick =  jest.fn(() => {});
    let handleclick = jest.fn();
    let {container} = render(  
      <Provider store={store}>
        <ViewListCard {...props}  onclick={handleclick()}/>
      </Provider>, {attachTo: document.body} 
    );
    expect(container.getElementsByClassName('child-caret-prod').length).toBe(3);
    fireEvent.click(container.getElementsByClassName('child-caret-prod')[0]);
    expect(handleclick).toBeCalled();
  });
});
describe("Tests for ViewListCard - event handler- /document.getElementsByClassName('child-caret')", () => {
  let store;
  function createTestStore() {
      const store = configureStore({reducer});
      return store;
    }
    beforeEach(() => {
      store = createTestStore();
      jest.resetModules();
    });   
 
  it('props.element.title === "prodAndCoverage2"', () => {
    props  = require('./test.helper-child-caret1.json');
    props.onclick =  jest.fn();
    props.onClick =  jest.fn(() => {});
    let handleclick = jest.fn();
    let {container} = render(  
      <Provider store={store}>
        <ViewListCard {...props}  onclick={handleclick()}/>
      </Provider>, {attachTo: document.body} 
    );
    expect(container.getElementsByClassName('child-caret').length).toBe(3);
    fireEvent.click(container.getElementsByClassName('child-caret')[0]);
    expect(handleclick).toBeCalled();
  });
});
describe("Tests for ViewListCard - event handler- /document.getElementsByClassName('caret')", () => {
  let store;
  function createTestStore() {
      const store = configureStore({reducer});
      return store;
    }
    beforeEach(() => {
      store = createTestStore();
      jest.resetModules();
    });   
 
  it('props.element.title === "prodAndCoverage2"', () => {
    props = require('./test.helper-caret1.json');
    props.onclick =  jest.fn();
    props.onClick =  jest.fn(() => {});
    let handleclick = jest.fn();
    let {container} = render(  
      <Provider store={store}>
        <ViewListCard {...props}  onclick={handleclick()}/>
      </Provider>, {attachTo: document.body} 
    );
    expect(container.getElementsByClassName('caret').length).toBe(3);
    fireEvent.click(container.getElementsByClassName('caret')[0]);
    expect(handleclick).toBeCalled();
  });
});
