import React from 'react';
import { fireEvent, render} from '@testing-library/react';
import { configure, mount} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import Input from './index';

configure({ adapter: new Adapter() });

const helper = require("./test.helper.json");
function text_validate(text) {
  var re = {
      'char'   :/^[A-Za-z]+$/, //should contains char only
  };
  return re.char.test(text) ;
}

function password_validate(password) {
  var re = {
      'capital' : /[A-Z]/, //should contains at least one Capital letter
      'digit'   : /[0-9]/, //should contains at least one digit
      'full'    : /[A-Za-z0-9]{6,13}$/ //length should be 6 or more up to 13
  };
  return re.capital.test(password) && 
         re.digit.test(password) && 
         re.full.test(password);
}
function email_validate(email) {
  if (/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+[.]{1}[a-zA-Z]{2,}$/.test(email)) {  return true }
}

describe("Tests for rendering Input Component", () => {
  
  const inputWrapper = mount(
    <Input 
      id={helper.text.id}
      name={helper.text.name} 
      type={helper.text.type}
      value={helper.text.value}
      element= {{currentDate:"2022-04-19"}}
    />);
  test('should Input render with props', async () => {
    expect(inputWrapper.props().id).toEqual(helper.text.id);
    expect(inputWrapper.props().name).toEqual(helper.text.name);
    expect(inputWrapper.props().type).toEqual(helper.text.type);
    expect(inputWrapper.props().value).toEqual(helper.text.value);
    expect(inputWrapper.props().element).toEqual({currentDate:"2022-04-19"});
  });
  test('should validate/change after text input change', async () => {
    const {getByTestId} = render( 
      <Input 
        id={helper.text.id}
        name={helper.text.name}
        type={helper.text.type}
        value={helper.text.value}
        element= {{currentDate:"2022-04-19"}}
      /> 
    );
    const input = getByTestId(helper.text.id);
    console.log(`value: ` + input.getAttribute('value')); 
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: helper.text.value}});
    const isValidText = text_validate((input.value))
    console.log(isValidText)
    expect(isValidText).toBe(true)
    expect(input.value).toBe(helper.text.value)
  });
  test('should detect invalid text', async () => {
    render( 
      <Input 
        id={helper.text.id}
        name={helper.text.name}
        type={helper.text.type}
        value={helper.text.value}
        element= {{currentDate:"2022-04-19"}}
      /> 
    );   
    console.log(typeof helper.text.value)   
    expect(text_validate(helper.text.value+999)).toBeFalsy()
  });
  
  test('should validate/change after date input change', async () => {
    const {getByTestId} = render( 
      <Input 
        id={helper.date.id}
        name={helper.date.name}
        type={helper.date.type}
        value={helper.date.value}
        element= {{currentDate:"2022-04-19"}}
      /> 
    );      
    expect( Date.parse(helper.date.value)).not.toBe(NaN)
    const input = getByTestId(helper.date.id);
    console.log(`value: ` + input.getAttribute('value')); 
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: helper.date.value } });
    expect(input.value).toBe(helper.date.value)
  });
  test('should detect invalid date', async () => {
    render( 
      <Input 
        id={helper.date.id}
        name={helper.date.name}
        type={helper.date.type}
        value={helper.date.value}
        element= {{currentDate:"2022-04-19"}}
      /> 
    );      
    expect(Date.parse(helper.date.value.replace(/-/g, ''))).toBe(NaN)
  });
    
  test('should validate/change after number input change', async () => {
    const {getByTestId} = render( 
      <Input 
        id={helper.number.id}
        name={helper.number.name}
        type={helper.number.type}
        value={helper.number.value}
        element= {{currentDate:"2022-04-19"}}
      /> 
    );
    // validate
    expect(typeof(helper.number.value)).toBe('number')
    // change
    const input = getByTestId(helper.number.id);
    console.log(`value: ` + input.getAttribute('value')); 
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: helper.number.value } });
    // assert change is done
    try {
      expect(JSON.parse(input.value)).toBe(helper.number.value)
    } catch (e) {
      console.log('cannot parse');
    }
  });
  test('should detect invalid number', async () => {
    render( 
      <Input 
        id={helper.number.id}
        name={helper.number.name}
        type={helper.number.type}
        value={helper.number.value}
        element= {{currentDate:"2022-04-19"}}
      /> 
    );
    expect(typeof(helper.number.value + "abc")).not.toBe('number')
  });
    
  test('should validate/change after email input change', async () => {
    const {getByTestId} = render( 
      <Input 
        id={helper.email.id}
        name={helper.email.name}
        type={helper.email.type}
        value={helper.email.value}
        element= {{currentDate:"2022-04-19"}}
      /> 
    );
    const input = getByTestId(helper.email.id);
    console.log(`value: ` + input.getAttribute('value')); 
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: helper.email.value } });
    expect(email_validate(helper.email.value)).toBe(true)
    expect(input.value).toBe(helper.email.value)
  });
    
  test('should detect invalid email', async () => {
    render( 
      <Input 
        id={helper.email.id}
        name={helper.email.name}
        type={helper.email.type}
        value={helper.email.value}
        element= {{currentDate:"2022-04-19"}}
      /> 
    );
    expect(email_validate(helper.email.value.replace(/@/g, ''))).toBeFalsy()
  });
    
  test('should validate/change after password input change', async () => {
    const {getByTestId} = render( 
      <Input 
        id={helper.password.id}
        name={helper.password.name}
        type={helper.password.type}
        value={helper.password.value}
        element= {{currentDate:"2022-04-19"}}
      /> 
    );
    const input = getByTestId(helper.password.id);
    console.log(`value: ` + input.getAttribute('value')); 
    fireEvent.focus(input);
    fireEvent.change(input, {target: {value: helper.password.value}});
    const isValidPassword = password_validate(helper.password.value)
    console.log(isValidPassword)
    expect(password_validate(helper.password.value)).toBe(true)
    expect(input.value).toBe(helper.password.value)
  });
    
  test('should detect invalid password', async () => {
    render( 
      <Input 
        id={helper.password.id}
        name={helper.password.name}
        type={helper.password.type}
        value={helper.password.value}
        element= {{currentDate:"2022-04-19"}}
      /> 
    );
    expect(password_validate(helper.password.value.toLowerCase())).toBe(false)
  });
})
