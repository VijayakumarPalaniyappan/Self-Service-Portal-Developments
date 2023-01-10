import React from 'react';
import { render, screen } from '@testing-library/react';
import { configure,mount} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import StatusBadge from './index';

configure({ adapter: new Adapter() });

const helper = require("./test.helper.json");

describe("Tests for rendering StatusBadge Component", () => {
  
  test('should StatusBadge render with props', () => {
    const wrapper = 
    mount(
      <StatusBadge
        text={helper.statusOne.text}
        className={helper.statusOne.className}
       /> 
    );
    expect(wrapper.props().text).toEqual(helper.statusOne.text);
    expect(wrapper.props().className).toEqual(helper.statusOne.className);
  });
 
 
  test('should have correct attributes', () => {
    render(
      <StatusBadge
        text={helper.statusOne.text}
        className={helper.statusOne.className}
       /> 
    );
    const status = screen.getByTestId(helper.statusOne.text);
    expect(status).toHaveAttribute('class', `statusBadge py-1 px-2 `+helper.statusOne.className);  
    expect(screen.getByText(helper.statusOne.text)).toBeInTheDocument();
  });

  test('should not have wrong attributes', () => {
    render(
      <StatusBadge
        text={helper.statusOne.text}
        className={helper.statusOne.className}
       /> 
    );
    const status = screen.getByTestId(helper.statusOne.text);
    expect(status).not.toHaveAttribute('class', helper.statusOne.className);  
  });
});
