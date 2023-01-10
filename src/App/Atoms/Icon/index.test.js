import React from 'react';
import { configure,mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import Icon from './index';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

configure({ adapter: new Adapter() });

const helper = require("./test.helper.json");

describe("Tests for rendering Icon Component - Icon", () => {
  let wrapper;
  it('should Icon render without crashing', () => {
    wrapper = mount (  
      <Icon
        icon={helper.userCircle.iconType}
        size={helper.userCircle.size}
        label={helper.userCircle.label}
      /> 
    )
  });

  it('should Icon pass snapshot test', () => {
    wrapper = shallow(  
      <Icon
        icon={helper.userCircle.iconType}
        size={helper.userCircle.size}
        label={helper.userCircle.label}
      /> 
    );
    expect(wrapper).toMatchSnapshot();
  });

  it('should Icon render with props', async () => {
    const handleClick =  jest.fn();
    wrapper = mount(
      <Icon
        icon={helper.userCircle.iconType}
        size={helper.userCircle.size}
        label={helper.userCircle.label}
        onClick={handleClick()}
       /> 
    );
    expect(wrapper.props().icon).toEqual(helper.userCircle.iconType);
    expect(wrapper.props().size).toEqual(helper.userCircle.size);
    expect(wrapper.props().label).toEqual(helper.userCircle.label);
    expect(wrapper.props().onClick).toEqual(handleClick());
  });
  
  it('should render FontAwesomeIcon component', () => {
    expect(wrapper.find(FontAwesomeIcon)).toHaveLength(1);
  });
})
