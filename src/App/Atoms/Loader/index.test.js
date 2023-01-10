import React from 'react';
import { configure,mount} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import Loader from './index';

configure({ adapter: new Adapter() });

const helper = require("./test.helper.json");

describe("Tests for rendering Loader Component", () => {
  
  test('should Loader render with loadTrue props', () => {
    const wrapper = mount(
      <Loader loading={helper.load.loadTrue} /> );
    expect(wrapper.props().loading).toEqual(helper.load.loadTrue);
    expect(wrapper.props().loading).not.toEqual(helper.load.loadFalse);
  });

  test('should Loader render with loadFalse props', () => {
    const wrapper = mount(
      <Loader loading={helper.load.loadFalse} /> );
    expect(wrapper.props().loading).toEqual(helper.load.loadFalse);
    expect(wrapper.props().loading).not.toEqual(helper.load.loadTrue);
  });
})
