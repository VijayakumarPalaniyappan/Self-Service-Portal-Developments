import React from 'react';
import { configure, mount} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import TreeCard from './index';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import reducer from '../../../Store/Slices/reducer';
configure({ adapter: new Adapter() });

const helper = require("./test.helper.json");
const props = helper;

let wrapper;
describe("Tests for rendering TreeCard Component", () => {
  let store;
  function createTestStore() {
    const store = configureStore({reducer});
    return store;
  }
  beforeEach(() => {
    store = createTestStore();
    jest.resetModules();
  });         

  it('should TreeCard render without crashing', () => {
    wrapper = mount (  
      <Provider store={store}>
        <TreeCard  {...props}/>
      </Provider>
    );
  });
 
  it('should TreeCard pass snapshot test', () => {
    wrapper = mount (  
      <Provider store={store}>
        <TreeCard  {...props}/>
      </Provider>
    );
    expect(wrapper).toMatchSnapshot();
  });
});
describe("Tests for rendering TreeCard Component-html-", () => {
  let store;
  function createTestStore() {
    const store = configureStore({reducer});
    return store;
  }
  beforeEach(() => {
    store = createTestStore();
    jest.resetModules();
  });         
  let props = require('./test.helper-html-.json');

  it('should TreeCard render without crashing', () => {
    let onClick = jest.fn();
    const event = {target : {id :'Indemnifications'} };         
   
    wrapper = mount (  
      <Provider store={store}>
        <TreeCard  {...props} onClick={onClick()}/>
      </Provider>
    );
    console.log(wrapper.debug())
    let span = wrapper.find('#Indemnifications');
    expect(span.length).toBeGreaterThan(0);
    span.at(0).simulate('click', event);
     expect(onClick).toBeCalled();
  });
});

describe("Tests for rendering TreeCard Component-mount", () => {
  let store;
  function createTestStore() {
    const store = configureStore({reducer});
    return store;
  }
  beforeEach(() => {
    store = createTestStore();
    jest.resetModules();
  });         
  let props = require("./test.helper.json");

  it('should TreeCard render without crashing', () => {
    let onClick = jest.fn(()=>{});
    const event = {target : {id :'Indemnifications'} };         
    wrapper = mount (  
       <Provider store={store}>
        <TreeCard  {...props} onClick={onClick()}/>
       </Provider>,{attachTo: document.body} 
    );
    let span = wrapper.find('#Indemnifications');
    expect(span.length).toBeGreaterThan(0);
    span.at(0).simulate('click', event);
    expect(onClick).toBeCalled();
  });
});


