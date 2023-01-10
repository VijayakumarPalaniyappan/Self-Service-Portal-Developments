import React from 'react';
import { configure,mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import Pie from './index';

configure({ adapter: new Adapter() });

describe("Tests for rendering Pie Component", () => {
  // let props = {
  //   result : [
  //     { element : {
  //       responseFrom : [  {element : {name :"restest"}}],
  //       chartData:{chartType: "Doughnut",
  //       displayChartLegend: true,
  //       name: "participationChart",
  //       placement: "col-lg-6 col-sm-6",
  //       responseFrom: "ContractInformation",
  //       symbol: "%",
  //       title: "By Participation",
  //       type: "charter"}
  //     }}
  //   ],
  //   element : {
  //     responseFrom : [  {element : {name :"restest"}}],
  //     chartData:{chartType: "Doughnut",
  //     displayChartLegend: true,
  //     name: "participationChart",
  //     placement: "col-lg-6 col-sm-6",
  //     responseFrom: "ContractInformation",
  //     symbol: "%",
  //     title: "By Participation",
  //     type: "charter"}
  //   },
  //   symbol :"$",
  //   displayLegend : true,
  //   data: {one: "one"}
  // };
  const defaultProps = {
    data: [
        { label: 'TotalConfirmed', value: 20917 },
        { label: 'TotalDeaths', value: 369 },
        { label: 'TotalRecovered', value: 2171 },
    ],
    height: 200,
    width: 200,
    r: 30,
    ir: 10,
  };
  let wrapper;
  it('should Pie render without crashing', () => {
    mount(
      <Pie {...defaultProps}  />
    );
  });

  it('should render Pie', () => {
    wrapper = mount(<Pie {...defaultProps} />);
    expect(wrapper.find('Pie')).toHaveLength(1);
  });

  it('should pass snapshot test', () => {
    const wrapper = shallow(<Pie {...defaultProps} />);
    expect(wrapper).toMatchSnapshot();
  });
});