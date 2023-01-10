import React from 'react';
import { configure, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import TitleCard from './index';

configure({ adapter: new Adapter() });

const helper = require("./test.helper.json");
const props = helper;

let wrapper;
describe("Tests for rendering TitleCard Component", () => {
  it('should TitleCard render without crashing', () => {
    wrapper = shallow ( <TitleCard  {...props}/>);
  });
  it('should TitleCard pass snapshot test', () => {
    wrapper = shallow(<TitleCard  {...props}/>);
    expect(wrapper).toMatchSnapshot();
  });
})
