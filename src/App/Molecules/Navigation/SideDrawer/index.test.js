import React from 'react'

import { configure, mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import SideDrawer from './index';

configure({ adapter: new Adapter() });

describe("Tests for rendering SideDrawer Component", () => {
    let wrapper;
    let props = {
        open: true,
        sideBarOpen: false,
        children: "test",
            item: {
                to: "test", 
                dropdownLink: "test", 
                dropdownSubLinks:[{placement: "test", subLinkContent: "test", to: "test" }, "two"]
            },
            onClose: jest.fn()
    };
    it('should render without crashing', () => {
      shallow(<SideDrawer {...props}/>);
    });
    
    it('should pass shallow snapshot test', () => {
        shallow(<SideDrawer  {...props} />);
        expect(wrapper).toMatchSnapshot();
    });

    it('should call onClick()', () => {
        wrapper = shallow(<SideDrawer {...props} onClick={props.onClose()}/>);
        console.log(wrapper.debug())
        // wrapper.find('Image').at(0).simulate('mouseenter'); //mouseenter
        // expect(props.handleOnClick).toBeCalled();
    });
});

