import React from 'react';
import { fireEvent, render, rerender, screen} from '@testing-library/react';
import { configure, mount} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import RadioButtonGroup from './index';

configure({ adapter: new Adapter() });

const helper = require("./test.helper.json");

describe("Tests for rendering RadioButtonGroup-Gender Component", () => {
  
  const inputWrapper = mount(
    <RadioButtonGroup 
      label={helper.gender.inputs[0].label} 
      name={helper.gender.name} 
      value={helper.gender.value}
      checked={helper.gender.checked}
    />);
  test('should RadioButtonGroup render with props', async () => {
    expect(inputWrapper.props().name).toEqual(helper.gender.name);
    expect(inputWrapper.props().label).toEqual(helper.gender.inputs[0].label);
    expect(inputWrapper.props().value).toEqual(helper.gender.value);
    expect(inputWrapper.props().checked).toEqual(helper.gender.checked);
  });
  test('should change selected value after gender/male change (0 be 1)', async () => {
    render(
      <label>
        <RadioButtonGroup 
          label={helper.gender.inputs[0].label} 
          name={helper.gender.name} 
          value={helper.gender.value}
          checked={helper.gender.checked}
        />
        {helper.gender.inputs[0].label} 
      </label>
    );
    const input = screen.getByText(helper.gender.inputs[0].label);
    fireEvent.click(input, { target: { checked: helper.gender.inputs[1].label}});
    console.log(input.checked)
    expect(input.checked).toBe(helper.gender.inputs[1].label);
  });
  test('should render correct value after gender/male change(0 be 1)', async () => {
    render(
      <label>
        <RadioButtonGroup 
          label={helper.gender.inputs[0].label} 
          name={helper.gender.name} 
          value={helper.gender.value}
          checked={helper.gender.checked}
        />
        {helper.gender.inputs[0].label} 
      </label>
    );
    const input = screen.getByText(helper.gender.inputs[0].label);
    fireEvent.click(input, { target: { checked: helper.gender.inputs[1].label}});
    console.log(input.checked)
    expect(input.checked).not.toBe(helper.gender.inputs[0].label);
  });
  test('should change selected value after gender/female change (1 be 0)', async () => {
    render(
      <label>
        <RadioButtonGroup 
          label={helper.gender.inputs[1].label} 
          name={helper.gender.name} 
          value={helper.gender.value}
          checked={helper.gender.checked}
        />
        {helper.gender.inputs[1].label} 
      </label>
    );
    const input = screen.getByText(helper.gender.inputs[1].label);
    fireEvent.click(input, { target: { checked: helper.gender.inputs[0].label}});
    console.log(input.checked)
    expect(input.checked).toBe(helper.gender.inputs[0].label);
    expect(input.checked).not.toBe(helper.gender.inputs[1].label);
  });
  test('should render correct value after gender/female change (1 be 0)', async () => {
    render(
      <label>
        <RadioButtonGroup 
          label={helper.gender.inputs[1].label} 
          name={helper.gender.name} 
          value={helper.gender.value}
          checked={helper.gender.checked}
        />
        {helper.gender.inputs[1].label} 
      </label>
    );
    const input = screen.getByText(helper.gender.inputs[1].label);
    fireEvent.click(input, { target: { checked: helper.gender.inputs[0].label}});
    console.log(input.checked)
    expect(input.checked).not.toBe(helper.gender.inputs[1].label);
  });
  test('should change selected value after member/all member change (0 be 1)', async () => {
    render(
      <label>
        <RadioButtonGroup 
          label={helper.member.inputs[0].label} 
          name={helper.member.name} 
          value={helper.member.value}
          checked={helper.member.checked}
        />
        {helper.member.inputs[0].label} 
      </label>
    );
    const input = screen.getByText(helper.member.inputs[0].label);
    fireEvent.click(input, { target: { checked: helper.member.inputs[1].label}});
    console.log(input.checked)
    expect(input.checked).toBe(helper.member.inputs[1].label);
  });
  test('should render correct value after member/all member change (0 be 1)', async () => {
    render(
      <label>
        <RadioButtonGroup 
          label={helper.member.inputs[0].label} 
          name={helper.member.name} 
          value={helper.member.value}
          checked={helper.member.checked}
        />
        {helper.member.inputs[0].label} 
      </label>
    );
    const input = screen.getByText(helper.member.inputs[0].label);
    fireEvent.click(input, { target: { checked: helper.member.inputs[1].label}});
    console.log(input.checked)
    expect(input.checked).not.toBe(helper.member.inputs[0].label);
  });
  test('should change selected value after member/enrolled member change (1 be 0)', async () => {
    render(
      <label>
        <RadioButtonGroup 
          label={helper.member.inputs[1].label} 
          name={helper.member.name} 
          value={helper.member.value}
          checked={helper.member.checked}
        />
        {helper.member.inputs[1].label} 
      </label>
    );
    const input = screen.getByText(helper.member.inputs[1].label);
    fireEvent.click(input, { target: { checked: helper.member.inputs[0].label}});
    console.log(input.checked)
    expect(input.checked).toBe(helper.member.inputs[0].label);
    expect(input.checked).not.toBe(helper.member.inputs[1].label);
  });
  test('should render correct value after member/enrolled member change (1 be 0)', async () => {
    render(
      <label>
        <RadioButtonGroup 
          label={helper.member.inputs[1].label} 
          name={helper.member.name} 
          value={helper.member.value}
          checked={helper.member.checked}
        />
        {helper.member.inputs[1].label} 
      </label>
    );
    const input = screen.getByText(helper.member.inputs[1].label);
    fireEvent.click(input, { target: { checked: helper.member.inputs[0].label}});
    console.log(input.checked)
    expect(input.checked).not.toBe(helper.member.inputs[1].label);
  });
})
