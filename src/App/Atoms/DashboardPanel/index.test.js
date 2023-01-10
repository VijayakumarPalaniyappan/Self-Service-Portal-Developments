import React from 'react';
import { configure,mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import DashboardPanel from './index';

configure({ adapter: new Adapter() });

const helper = require("./test.helper.json");
let wrapper;
describe("Tests for rendering DashboardPanel Component", () => {
  it('should DashboardPanel render without crashing', () => {
    wrapper = mount (  
      <DashboardPanel
        header={helper.panel.header.divClassName}
        children={helper.panel.children.InfoListBalanceInfo[0].label}
        className={helper.panel.className}
      /> 
    );
  });

  it('should DashboardPanel pass snapshot test', () => {
    wrapper = shallow(  
      <DashboardPanel
        header={helper.panel.header.divClassName}
        children={helper.panel.children.InfoListBalanceInfo[0].label}
        className={helper.panel.className}
      />
    );
    expect(wrapper).toMatchSnapshot();
  });

  test('should DashboardPanel render with props', () => {
    wrapper = mount(
      <DashboardPanel
        header={helper.panel.header.divClassName}
        children={helper.panel.children.InfoListBalanceInfo[0].label}
        className={helper.panel.className}
      /> 
    );
    expect(wrapper.props().header).toEqual(helper.panel.header.divClassName);
    expect(wrapper.props().children).toEqual(helper.panel.children.InfoListBalanceInfo[0].label);
    expect(wrapper.props().className).toEqual(helper.panel.className);
  });
})
