import React from 'react'

import { configure, mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import InnerFormGenerator from './index';
import { act } from 'react-dom/test-utils';

configure({ adapter: new Adapter() });

describe("Tests for rendering InnerFormGenerator", () => {

  let props = {
    content: {
      layout:{
        formType: "searchForm"
      }
    },
    showTitle: true,
    formik:{
      values: {
        legalEntityName: "test"
      }
    },
    contentData: {one: "one"},
    currentStep: {one: "one"},
    eee: {one: "one"},
    data: {one: "one"},
    maxLength: 5,
    skipAndGo: true,
    innerForm: true,
    setSkipAndGo: () => {},
    SetContentData: () => {},
    updateFormData: () => {}
  };
  let wrapper;
  
  it('should render without crashing', () => {
    shallow( <InnerFormGenerator {...props} />);
  });
  
  it('should pass mount snapshot test', () => {
    shallow(<InnerFormGenerator {...props}/>);
      expect(wrapper).toMatchSnapshot();
  });
});

describe("Tests for rendering InnerFormGenerator-formType", () => {

  let props = {
    content: {
      layout:{
        formType: "search"
      }
    },
    showTitle: true,
    formik:{
      values: {
        legalEntityName: "test"
      }
    },
    contentData: {one: "one"},
    currentStep: {one: "one"},
    eee: {one: "one"},
    data: {one: "one"},
    maxLength: 5,
    skipAndGo: true,
    innerForm: true,
    setSkipAndGo: () => {},
    SetContentData: () => {},
    updateFormData: () => {}
  };
  let wrapper;
  
  it('should render without crashing', () => {
    shallow( <InnerFormGenerator {...props} />);
  });
  
  it('should pass mount snapshot test', () => {
    shallow(<InnerFormGenerator {...props}/>);
      expect(wrapper).toMatchSnapshot();
  });
});