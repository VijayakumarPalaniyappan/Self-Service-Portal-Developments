import React from 'react'

import { configure, mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import Pagination from './index';

configure({ adapter: new Adapter() });

//const props = require('./test.helper.json');
let props ={
    "range": {
      "minRange": 1,
      "maxRange": 5
    },
    "minLimitReached": true,
    "maxLimitReached": true,
    "resultCount": 2,
    "paginationConfig": {
      "defaultValue": "test",
      "options": ["one", "two"],
      "leftTextAddOn": "test"
    },
    "setRange": jest.fn(),
    "setMaxLength": jest.fn()
  }
describe("Tests for rendering Modal Component", () => {
    let wrapper;
     
    it('should render without crashing', () => {
      shallow( <Pagination {...props}/>);
    });
    
    it('should pass shallow snapshot test', () => {
        shallow(<Pagination  {...props} />);
        expect(wrapper).toMatchSnapshot();
    });

    it('should call Icon-1 onClick()', () => {
        wrapper = shallow( <Pagination {...props} onClick={props.setRange()}/>);
        wrapper.find('Icon').at(0).simulate('click');
        expect(props.setRange).toBeCalled();
    });

    it('should call Icon-2 onClick()', () => {
        wrapper = shallow( <Pagination {...props} onClick={props.setRange()}/>);
        wrapper.find('Icon').at(1).simulate('click');
        expect(props.setRange).toBeCalled();
    });

    it('should call Select onChange()', () => {
        wrapper = shallow( <Pagination {...props} onChange={props.setMaxLength()}/>);
        wrapper.find('Select').at(0).simulate('change', {target: {value: 1}});
        expect(props.setMaxLength).toBeCalled();
    });
   
})