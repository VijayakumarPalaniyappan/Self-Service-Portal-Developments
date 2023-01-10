import React from 'react'

import { configure, mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import MultiModal from './index';

configure({ adapter: new Adapter() });
const props = require('./test.helper.json');

describe("Tests for rendering MultiModal Component", () => {
    let wrapper;
   
    it('should render without crashing', () => {
      shallow( <MultiModal {...props}/>);
    });
    
    it('should pass shallow snapshot test', () => {
        shallow(<MultiModal  {...props} />);
        expect(wrapper).toMatchSnapshot();
    });
   
})