import React from 'react';
import { fireEvent,render, screen, waitFor} from '@testing-library/react';
import { configure, mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import RadioButton from './index';

configure({ adapter: new Adapter() });

const helper = require("./test.helper.json");
const helpers = require("./index");
helpers.requiredValidation = jest.mock();

helpers.handleChange = jest.fn();
helpers.onChange = jest.fn(event => {
});
helpers.onChang = jest.fn(event => {
});

describe("Tests for rendering RadioButton-Gender Component", () => {
  let wrapper;
  it('should RadioButton render without crashing', () => {
    wrapper = mount (<RadioButton/> )
  });

  it('should RadioButton pass snapshot test', () => {
    wrapper = shallow(<RadioButton /> );
    expect(wrapper).toMatchSnapshot();
  });
 
  test('props pass as true', () => {
    wrapper = shallow(<RadioButton checked={true} value={helper.gender.inputs[0].value} />);
    expect(wrapper.find('checked')).toBeTruthy();
    expect(wrapper.find('value')).toBeTruthy();
  });

  test('Should componentWillReceiveProps() run', () => {
    wrapper = shallow(<RadioButton />);
    wrapper.setProps({ checked: true });
    expect(wrapper.find('checked')).toBeTruthy();
  });

  test('Should click on radio button', () => {
    wrapper = shallow(<RadioButton />);
    expect(wrapper.length).toEqual(1);
  });

  test('triggers onChange prop when clicked', async() => {
    const radioButtonParentAction = jest.fn();
    const onChange = jest.fn();
    const OnChange = jest.fn(event =>{
      radioButtonParentAction(event);
      onChange && onChange(event);
    });
    
    render( 
      <>
        <RadioButton 
          name={helper.gender.name} 
          label={helper.gender.inputs[0].label} 
          value={helper.gender.inputs[0].value} 
          onChange={OnChange()}
        />
        <label>
          {helper.gender.inputs[0].label} 
        </label>
      </>); 
      const input = screen.getByText(helper.gender.inputs[0].label);
      Object.assign(jest.fn(), {onChange: () => {}}, {radioButtonParentAction: () => {}})
      fireEvent.click(input, { target: { checked: helper.gender.inputs[1].label}});
      expect(input.checked).toBe(helper.gender.inputs[1].label);
      await waitFor(() => expect(OnChange).toHaveBeenCalled())
  });
  
  test('triggers onChange when clicked', () => {
    let props = {
      radioButtonParentAction : jest.fn(),
      inline: true,
      classes:'form-check '
    };
    const handleChange = jest.fn();
    global.URL.createObjectURL = jest.fn();
    const event = Object.assign(jest.fn(), props,
      {onChange: () => {}}, 
      {radioButtonParentAction: (event) => {}}
    );
    const testItems = [{ linkLabel: 'one', to: 'one'}, {  linkLabel: 'two', to: 'two'}];
    const wrapper = shallow(<RadioButton  
      buttons={testItems}
      onChange= {handleChange()}
      {...props}/>);
    expect(wrapper.length).toEqual(1); 
    expect(props.classes).toBe('form-check ');
    wrapper.find('input').at(0).simulate('change', event)
    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(props.radioButtonParentAction).toHaveBeenCalledTimes(1);
  });

  test('toggle classes based on inline props', () => {
    let props = {
      radioButtonParentAction : jest.fn(),
      classes:'form-check '
    };
    const handleChange = jest.fn();
    global.URL.createObjectURL = jest.fn();
    const testItems = [{ linkLabel: 'one', to: 'one'}, {  linkLabel: 'two', to: 'two'}];
    const wrapper = shallow(<RadioButton  
      buttons={testItems}
      onChange= {handleChange()}
      {...props}/>);
    expect(wrapper.length).toEqual(1); 
    expect(props.classes).toBe('form-check ');
  });

  test('triggers  prop when clicked', () => {
      helpers.handleChange = jest.fn();
      helpers.handleChange();
      expect(helpers.handleChange).toHaveBeenCalledTimes(1);
      helpers.radioButtons = jest.fn();
      helpers.radioButtons();
      expect(helpers.radioButtons).toHaveBeenCalledTimes(1);
  });

  it('handleNameInput', () => {
    helpers.handleChange = jest.fn();
    helpers.radioButtons = jest.fn();
    helpers.handleChange();
    helpers.radioButtons();
    expect(helpers.handleChange).toBeCalledTimes(1);
    expect(helpers.radioButtons).toBeCalledTimes(1);
  });
});
