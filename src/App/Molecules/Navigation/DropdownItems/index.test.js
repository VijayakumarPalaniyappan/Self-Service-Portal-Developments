import React from 'react'

import { configure, mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import DropdownItems from './index';

configure({ adapter: new Adapter() });

let props = {
        item: {
            to: "test", 
            dropdownLink: "test", 
            dropdownSubLinks:[{placement: "test", subLinkContent: "test", to: "test" }, "two"]
        },
        onClick: "test"//() => {console.log('ok')}
};

describe("Tests for rendering DropdownItems Component", () => {
    let wrapper;
   
    it('should render without crashing', () => {
      shallow(<DropdownItems {...props}/>);
    });
    
    it('should pass shallow snapshot test', () => {
        shallow(<DropdownItems  {...props} />);
        expect(wrapper).toMatchSnapshot();
    });

    it('should call resetDrawer()', () => {
        let resetDrawer = jest.fn(()=> {return {one: "one"}});
        wrapper = shallow(<DropdownItems {...props} onClick={resetDrawer()}/>);
        wrapper.find('Linker').at(1).simulate('click');
    });
})