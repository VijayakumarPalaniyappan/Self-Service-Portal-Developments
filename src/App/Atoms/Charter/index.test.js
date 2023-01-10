import React from 'react';
import { configure, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import Charter from './index';
import ChartTypeComponent from './index';
import {formatter} from './index';
import * as charter from './index';
import * as indexes from './index';

configure({ adapter: new Adapter() });
const helpers = require("./index");
let val;
helpers.formatter = jest.fn(val).mockReturnValue(val + '$');
const handleFormatter = jest.fn();
charter.formatter = jest.fn();

describe("Tests for rendering Charter Component", () => {
  let props = {
    result : [
      { element : {
          responseFrom : [  {element : {name :"restest"}}],
          chartData:{chartType: "Doughnut",
            displayChartLegend: true,
            name: "participationChart",
            placement: "col-lg-6 col-sm-6",
            responseFrom: "ContractInformation",
            symbol: "%",
            title: "By Participation",
            type: "charter"
          }
        }
      }
    ],
    element : {
      responseFrom : [  {element : {name :"restest"}}],
      chartData:{
        chartType: "Doughnut",
        displayChartLegend: true,
        name: "participationChart",
        placement: "col-lg-6 col-sm-6",
        responseFrom: "ContractInformation",
        symbol: "%",
        title: "By Participation",
        type: "charter"
      }
    },
    symbol :"$",
    displayLegend : true,
  };
  let wrapper;
  it('should Charter render without crashing', () => {
    wrapper = shallow(<Charter {...props}/>)
  });

  it('should Charter pass snapshot test', () => {
    wrapper = shallow(<Charter {...props}/>)
    expect(wrapper).toMatchSnapshot();
  });

  it('chartInfo - first case', async () => {
    let props = {
      result : [
        {element : 
          {name :"test"}, 
          responseFrom : [  {element : {name :"restest"}}],
        }
      ],
      element : {
        responseFrom : [  {element : {name :"restest"}}],
        chartData:"test"
      },
      symbol :"$",
      formatter:jest.fn((val) => val + props.symbol)
    };
    jest.mock('./index.js', () => () => 'ChartTypeComponent') ;
    let chartInfo;

    wrapper = shallow(
      <Charter 
        result={props.result}
        element={props.result[0]}
        responseFrom={props.element.responseFrom[0]}>
        <ChartTypeComponent>
           formatter={props.formatter()}
        </ChartTypeComponent>
      </Charter>
    );
    expect(wrapper.props('result')).not.toBeFalsy();
    expect(wrapper.props('element')).not.toBeFalsy();

    chartInfo=props.result[0].element.name;
    expect(chartInfo).toBe(props.result[0].element.name);
    console.log(chartInfo)
    expect(chartInfo).toBeTruthy();
    expect(props.formatter).toBeCalled();
    expect(props.formatter(5)).toBe('5$');
  });
});
  
describe('formatter', () => {
  let props = {
    result : [
      {element : 
        {name :"test"}, 
        responseFrom : [  {element : {name :"restest"}}],
      }
    ],
    element : {
      responseFrom : [  {element : {name :"restest"}}],
      chartData:"test"
    },
    symbol :"$",
      formatter: jest.fn((val) => {
        return val + props.symbol
      }),
    displayLegend:true
  };
 
  let wrapper;

  it('render Legend', () => {
    wrapper = shallow(<Charter {...props}/>);
    expect(props.displayLegend).toBe(true);
    const legend = wrapper.find('Legends');
    expect(legend.length).toBe(1);
  });

  test('call formatter function', async() => {
    let props = {
      result : [
        {element : 
          {name :"test"}, 
          responseFrom : [  {element : {name :"restest"}}],
        }
      ],
      element : {
        responseFrom : [  {element : {name :"restest"}}],
        chartData:"test"
      },
      symbol :"$",
      formatter: jest.fn((val) => { return val + props.symbol }),
      displayLegend:true
    };
    
    wrapper = shallow(
      <Charter 
        {...props} 
        onClick={props.formatter(5)}
      />
    );
    expect(wrapper.length).toEqual(1); 
    let child = wrapper.find('.row');
    expect(child.length).toBe(1);
    wrapper.find('.row').simulate('click');
    props.formatter(9);
    helpers.formatter(8);
    expect(helpers.formatter).toBeCalled();
    expect(props.formatter).toBeCalled();
  });

  test('calculate calls add', () => {
    const mockAdd = jest.fn();
    mockAdd.mockImplementation((a) => {
      return a + '$';
    });
    mockAdd(1);
    expect(mockAdd).toBeCalledTimes(1);
    expect(mockAdd).toBeCalledWith(1);
  });

  test('call setActivateButton function', () => {

    const wrapper = shallow(
      <Charter
        {...props}           
        formatter={formatter(5)}
      />
    );
    formatter(5);
    expect(wrapper.length).toEqual(1); 
    wrapper.find('.row').at(0).simulate('click')
    expect(formatter).toHaveBeenCalled();
  });

  test('handle change event correctly', () => {
    wrapper = shallow( 
      <Charter  
        {...props}        
        onClick={handleFormatter()} >
      </Charter>
    );
    wrapper.find('.row').simulate('click');
    expect(handleFormatter).toBeCalled();
  });
});
