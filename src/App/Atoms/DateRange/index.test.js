import React from 'react';
import { configure, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import DateRange from './index';

configure({ adapter: new Adapter() });

const helper = require("./test.helper.json");
const helpers = require("./index");

helpers.handleChange = jest.fn();
let wrapper;
describe("Tests for rendering DateRange Component", () => {
  it('should Icon render without crashing', () => {
    wrapper = shallow (  
      <DateRange
        fromId={helper.range.fromId}
        toId={helper.range.toId}
        fromName={helper.range.fromName}
        toName={helper.range.toName}
        fromValue={helper.range.fromValue}
        toValue={helper.range.toValue}
        onChange={helpers.handleChange()}
        className={helper.range.className}
      /> 
    );
  });

  it('should Icon pass snapshot test', () => {
    wrapper = shallow(  
      <DateRange
        fromId={helper.range.fromId}
        toId={helper.range.toId}
        fromName={helper.range.fromName}
        toName={helper.range.toName}
        fromValue={helper.range.fromValue}
        toValue={helper.range.toValue}
        onChange={helpers.handleChange()}
        className={helper.range.className}
      /> 
    );
    expect(wrapper).toMatchSnapshot();
  });
  
  test('triggers onMouseEnter prop when clicked', () => {
    const handleChange = jest.fn();
    global.URL.createObjectURL = jest.fn();
    const event = Object.assign(jest.fn(), {onChange: () => {}})
    const wrapper = shallow(<DateRange  onChange= {handleChange()}/>);
    expect(wrapper.length).toEqual(1); 
    wrapper.find('Input').at(0).simulate('change', event)
    expect(handleChange).toHaveBeenCalledTimes(1)
  })
})
