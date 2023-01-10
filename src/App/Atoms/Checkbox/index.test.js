import React from 'react';
import { fireEvent, render, screen} from '@testing-library/react';
import { configure, mount} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import Checkbox from './index';

configure({ adapter: new Adapter() });
const helper = require("./test.helper.json");

describe("Tests for rendering Checkbox Component", () => {
  const inputWrapper = mount(
    <Checkbox 
      name={helper.defaultMail.name} 
      label={helper.defaultMail.label} 
      cValue={helper.defaultMail.cValue}
      checked={helper.defaultMail.checked}
    />);
  test('should Checkbox render with props', async () => {
    expect(inputWrapper.props().name).toEqual(helper.defaultMail.name);
    expect(inputWrapper.props().label).toEqual(helper.defaultMail.label);
    expect(inputWrapper.props().cValue).toEqual(helper.defaultMail.cValue);
    expect(inputWrapper.props().checked).toEqual(helper.defaultMail.checked);
  });
  test('should change defaultMail: cValue=true, checked="checked"', async () => {
    render(
      <Checkbox 
        name={helper.defaultMail.name} 
        label={helper.defaultMail.label} 
        cValue={helper.defaultMail.cValue}
      />);
      const input = screen.getByText(helper.defaultMail.label);
      fireEvent.change(input, { target: { cValue: !helper.defaultMail.cValue}});
      fireEvent.change(input, { target: { checked: helper.setting.checkText}});
      console.log(input.cValue)
      console.log(input.checked)
      expect(input.cValue).toBe(!helper.defaultMail.cValue);
      expect(input.checked).toBe(helper.setting.checkText);
  });
  test('should render correct values for defaultMail', async () => {
    render(
      <Checkbox 
        name={helper.defaultMail.name} 
        label={helper.defaultMail.label} 
        value={helper.defaultMail.cValue}
      />);
      const input = screen.getByText(helper.defaultMail.label);
      fireEvent.change(input, { target: { cValue: !helper.defaultMail.value}});
      fireEvent.change(input, { target: { checked: helper.setting.checkText}});
      console.log(input.value)
      expect(input.cValue).not.toBe(helper.defaultMail.cValue);
      expect(input.checked).not.toBe("");
  });
  test('should change noMail: cValue=true, checked="checked"', async () => {
    render(
      <Checkbox 
        name={helper.noMail.name} 
        label={helper.noMail.label} 
        value={helper.noMail.value}
      />);
      const input = screen.getByText(helper.noMail.label);
      fireEvent.change(input, { target: { cValue: !helper.noMail.cValue}});
      fireEvent.change(input, { target: { checked: helper.setting.checkText}});
      console.log(input.cValue)
      expect(input.cValue).toBe(!helper.noMail.cValue);
      expect(input.checked).toBe("checked");  
  });
  test('should render correct values for noMail', async () => {
    render(
      <Checkbox 
        name={helper.noMail.name} 
        label={helper.noMail.label} 
        cValue={helper.noMail.cValue}
      />);
      const input = screen.getByText(helper.noMail.label);
      fireEvent.change(input, { target: { cValue: !helper.noMail.cValue}});
      fireEvent.change(input, { target: { checked: helper.setting.checkText}});
      console.log(input.cValue)
      expect(input.cValue).not.toBe(helper.noMail.cValue);
      expect(input.checked).not.toBe("");  
  });
})
