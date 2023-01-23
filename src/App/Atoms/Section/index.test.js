import React from 'react';
import { configure,mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import TextArea from './index';

configure({ adapter: new Adapter() });

const helper = require("./test.helper.json");
const helpers = require("./index");
helpers.preventDefault = jest.fn();
helpers.parentTextAreaAction = jest.fn();
helpers.setFocused = jest.fn();
helpers.onBlur = jest.fn();
helpers.onChange = jest.fn();
helpers.handleBlur =  jest.fn(event => {});
helpers.handleFocus = jest.fn();

let wrapper;

describe("Tests for rendering TextArea Component", () => {
  it('should TextArea render without crashing', () => {
    wrapper = shallow (  
      <TextArea
        id={helper.textArea.id}
        name={helper.textArea.name}
        label={helper.textArea.label}
        value={helper.textArea.value}
        className={helper.textArea.className}
        type={helper.textArea.type}
        hidden={helper.textArea.hidden}
        required={helper.textArea.required}
        defaultValue={helper.textArea.defaultValue}
      /> 
    );
  });

  it('should TextArea pass snapshot test', () => {
    wrapper = shallow(  
      <TextArea
        id={helper.textArea.id}
        name={helper.textArea.name}
        label={helper.textArea.label}
        value={helper.textArea.value}
        className={helper.textArea.className}
        type={helper.textArea.type}
        hidden={helper.textArea.hidden}
        required={helper.textArea.required}
        defaultValue={helper.textArea.defaultValue}
      /> );
    expect(wrapper).toMatchSnapshot();
  });

  it('should TextAtrea render with correct props', () => {
    wrapper = mount(  
      <TextArea
        id={helper.textArea.id}
        name={helper.textArea.name}
        label={helper.textArea.label}
        value={helper.textArea.value}
        className={helper.textArea.className}
        type={helper.textArea.type}
        hidden={helper.textArea.hidden}
        required={helper.textArea.required}
        defaultValue={helper.textArea.defaultValue}
        onBlur={helpers.handleBlur()}
        onFocus={helpers.handleFocus()}
      /> );
      expect(wrapper.props().id).toEqual(helper.textArea.id);
      expect(wrapper.props().name).toEqual(helper.textArea.name);
      expect(wrapper.props().label).toEqual(helper.textArea.label);
      expect(wrapper.props().value).toEqual(helper.textArea.value);
      expect(wrapper.props().className).toEqual(helper.textArea.className);
      expect(wrapper.props().type).toEqual(helper.textArea.type);
      expect(wrapper.props().hidden).toEqual(helper.textArea.hidden);
      expect(wrapper.props().required).toEqual(helper.textArea.required);
      expect(wrapper.props().defaultValue).toEqual(helper.textArea.defaultValue);
  });
  
  test('handle onChange() events', () => {
    mount(
      <TextArea 
        id={helper.textArea.id}
        name={helper.textArea.name}
        label={helper.textArea.label}
        value={helper.textArea.value}
        className={helper.textArea.className}
        type={helper.textArea.type}
        hidden={helper.textArea.hidden}
        required={helper.textArea.required}
        defaultValue={helper.textArea.defaultValue}
        data-testid={helper.textArea.id}
      />
    );
  });
  
  it("Fires on change correctly", () => {
    const props = {
      onChange: jest.fn()
    } 
    const t = shallow(<TextArea {...props} />);
    const event = Object.assign(jest.fn(), {preventDefault: () => {}})
    jest.resetAllMocks();
    t.find('textarea').simulate('change', event);
    expect(props.onChange).toHaveBeenCalledTimes(1);
    expect(props.onChange).toHaveBeenLastCalledWith(event);
  });
  it("Fires on blur correctly", () => {
    const props = {
    onBlur: jest.fn()
    }
    const t = shallow(<TextArea {...props} />);
    const event = Object.assign(jest.fn(), {preventDefault: () => {}})
    jest.resetAllMocks();
    t.find('textarea').simulate('blur', event);
    expect(props.onBlur).toHaveBeenCalledTimes(1);
    expect(props.onBlur).toHaveBeenLastCalledWith(event);
  });

  it("Fires on focus correctly", () => {
    const props = {
    onFocus: jest.fn()
    }
    const t = shallow(<TextArea {...props} />);
    const event = Object.assign(jest.fn(), {preventDefault: () => {}})
    jest.resetAllMocks();
    t.find('textarea').simulate('focus', event);
  });
})
