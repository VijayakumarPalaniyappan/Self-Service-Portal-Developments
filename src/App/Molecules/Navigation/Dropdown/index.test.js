import React from 'react'

import { configure, mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import DropdownMenu from './index';

configure({ adapter: new Adapter() });

let props = {
    dropdown: [
        {id: "test"}
    ],
    onClick: jest.fn()
};

describe("Tests for rendering DropdownMenu Component", () => {
    let wrapper;
   
    it('should render without crashing', () => {
      shallow(<DropdownMenu {...props}/>);
    });
    
    it('should pass shallow snapshot test', () => {
        shallow(<DropdownMenu  {...props} />);
        expect(wrapper).toMatchSnapshot();
    });

    it('should call onClick()', async() => {
        wrapper = shallow(<DropdownMenu {...props} onClick={props.onClick()}/>);
        console.log(wrapper.debug())
        wrapper.find('DropdownItems').simulate('click');
        expect(props.onClick).toBeCalled();
      });
})