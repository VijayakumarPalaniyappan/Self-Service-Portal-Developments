import React from 'react'

import { configure, mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import MultipleCard from './index';
import { act } from 'react-dom/test-utils';


configure({ adapter: new Adapter() });

describe("Tests for rendering MultipleCard", () => {

  let props = {
    element: {name: "test", image: "test", cardMembers:["one"]},
 
    formik: {
      values: "test",
      errors: {page: {test: "test"}}
    },
    formName: "page",
    result: {test:["one"]}
    
  };
  let wrapper;
  
  it('should render without crashing', () => {
    shallow( 
          <MultipleCard {...props} />);
  });
  it('should pass snapshot', () => {
     shallow( 
           <MultipleCard {...props} />
      );
      expect(wrapper).toMatchSnapshot();

   });
});



