import React from 'react'

import { configure, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import NavItem from './index';

configure({ adapter: new Adapter() });

describe("Tests for rendering NavItem Component", () => {
    let wrapper;
    let props = {
        expanded: true,
        sideBarOpen: false,
        children: "test",
            item: {
                to: "test", 
                dropdownLink: "test", 
                dropdownSubLinks:[{placement: "test", subLinkContent: "test", to: "test" }, "two"]
            },
            handleOnClick: jest.fn()
    };
    it('should render without crashing', () => {
      shallow(<NavItem {...props}/>);
    });
    
    it('should pass shallow snapshot test', () => {
        shallow(<NavItem  {...props} />);
        expect(wrapper).toMatchSnapshot();
    });

    it('should call onClick()', async() => {
        wrapper = shallow(<NavItem {...props} handleOnHover={props.handleOnClick()}/>);
        wrapper.find('Backdrop').at(0).simulate('mouseenter'); //mouseenter
        expect(props.handleOnClick).toBeCalled();
    });
});

describe("Tests for rendering NavItem Component - not expanded", () => {
    let wrapper;
    let props = {
        expanded: false,
        sideBarOpen: true,
        children: "test",
            item: {
                to: "test", 
                dropdownLink: "test", 
                dropdownSubLinks:[{placement: "test", subLinkContent: "test", to: "test" }, "two"]
            },
            handleOnClick: jest.fn()
    };
    it('should render without crashing', () => {
      shallow(<NavItem {...props}/>);
    });
    
    it('should pass shallow snapshot test', () => {
        shallow(<NavItem  {...props} />);
        expect(wrapper).toMatchSnapshot();
    });

    it('should call onClick()', async() => {
        wrapper = shallow(<NavItem {...props} onClick={props.handleOnClick()}/>);
        wrapper.find('Image').at(0).simulate('click');
    });
});

describe("Tests for rendering NavItem Component - expanded & sideBarOpen", () => {
    let wrapper;
    let props = {
        expanded: true,
        sideBarOpen: true,
        children: "test",
            item: {
                to: "test", 
                dropdownLink: "test", 
                dropdownSubLinks:[{placement: "test", subLinkContent: "test", to: "test" }, "two"]
            },
            handleOnClick: jest.fn()
    };
    it('should render without crashing', () => {
      shallow(<NavItem {...props}/>);
    });
    
    it('should pass shallow snapshot test', () => {
        shallow(<NavItem  {...props} />);
        expect(wrapper).toMatchSnapshot();
    });

    it('should call onClick()', () => {
        wrapper = shallow(<NavItem {...props} onClick={props.handleOnClick()}/>);
        wrapper.find('Image').at(0).simulate('click');
    });
})