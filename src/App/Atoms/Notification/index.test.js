import React from 'react';
import { configure,mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import Notification from './index';

configure({ adapter: new Adapter() });

const helper = require("./test.helper.json");
const props = helper;

describe("Tests for rendering Notification Component", () => {
  let wrapper;
  it('should Notification render without crashing', () => {
    wrapper = mount( <Notification {...props}/>);
  });
  it('should Notification pass snapshot test', () => {
    wrapper = shallow(<Notification   {...props} />)
    expect(wrapper).toMatchSnapshot();
  });
})
