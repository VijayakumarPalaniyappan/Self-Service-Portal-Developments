import React from 'react'

import { configure, mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import Panel from './Panel';

configure({ adapter: new Adapter() });
const props = require('./test.helper.json');

describe("Tests for rendering Panel Component", () => {
    let wrapper;
   
    it('should render without crashing', () => {
        shallow( <Panel {...props}/>);
    });
    
    it('should pass shallow snapshot test', () => {
        shallow(<Panel  {...props} />);
        expect(wrapper).toMatchSnapshot();
    });
})