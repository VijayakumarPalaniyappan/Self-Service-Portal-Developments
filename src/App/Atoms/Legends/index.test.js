import React from 'react';
import { configure,mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import Legends from './index';
import Icon from '../Icon';
configure({ adapter: new Adapter() });

const helper = require("./test.helper.json");
describe("Tests for rendering Legends Component", () => {
  it('should Legends render without crashing', () => {
    const props = [{ 
      labels:{name:"test"}, 
      datasets:[{backgroudColor:["blue"]}]
    }];
    shallow(<Legends data = {props}  /> );
  });
  
  it('should Legends pass snapshot', () => {
    const props = [{ 
      labels:{name:"test"}, 
      datasets:[{backgroudColor:["blue"]}]
    }];
    const wrapper = shallow(<Legends data = {props}  />);
    expect(wrapper).toMatchSnapshot();
  });
  
  it('should render Icon', () => {
    let  props = helper;
    const wrapper = shallow(<Legends {...props}  />);
    expect(wrapper.find(Icon)).toBeTruthy();
    expect((wrapper.props()).length).toEqual(props.length);
  });
 
  test('should Legends render with required props', async () => {
    const props = [{ 
      labels:{name:"test"}, 
      datasets:[{backgroudColor:["blue"]}]
    }];
    const wrapper = mount(
      <Legends data = {props} />);  
    expect(wrapper.props().data).toEqual(props);
  });
});
  


