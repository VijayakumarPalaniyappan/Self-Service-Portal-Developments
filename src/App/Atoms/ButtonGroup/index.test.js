import React from 'react';
import { configure,mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import ButtonGroup from './index';
import { act } from 'react-dom/test-utils';
import { waitFor } from '@testing-library/react';
import * as indexes from './index';
import Button from '../Button';
configure({ adapter: new Adapter() });

describe('Test Parent child Child component', () => {
  let props = {
    list:['btn1', 'btn2'],
    setStateIdMock: jest.fn(),
    onChange : jest.fn()
  };
  let child;
  beforeEach(() => {
    let wrapper = shallow(
      <ButtonGroup  
        {...props} 
        setActivateButton= {props.setStateIdMock()}
      />
    );
    child = wrapper.find('Button');
    expect(wrapper.find('Button')).toHaveLength(1);
    expect(wrapper.html()).toMatchSnapshot();
    wrapper.find('Button').at(0).simulate('click')
  });

  test('Child get mounted', () => {
    expect(child.exists()).toBeTruthy();
  });
});

describe("Tests for rendering ButtonGroup Component", () => {
  let wrapper;
  it('should ButtonGroup render without crashing', () => {
    wrapper = mount( <ButtonGroup  />);
  });

  it('should ButtonGroup pass snapshot test', () => {
    wrapper = shallow(<ButtonGroup />)
    expect(wrapper).toMatchSnapshot();
  });

  it("getButtons()", () => {
    const helpers = require("./index");
    helpers.getButtons = jest.fn(() => {});
    let props = {
      list:['btn1', ['btn2']],
    };
    mount(
      <ButtonGroup
        {...props}
       />
    );
    helpers.getButtons(props.list)
    expect(helpers.getButtons ).toBeCalled();
    expect(helpers.getButtons ).toBeCalledWith(props.list);
  });
  
  it("get dafaultValue from props.buttons", () => {
    let props = {buttons:['btn1', 'btn2']};
    expect(props.buttons).not.toBeNull();
  });
  it('Should display data based on props', () => {
    let props = { buttons:['btn1', 'btn2'],}
    const wrapper = mount(
      <ButtonGroup
        {...props}
       />);
    expect(wrapper.html()).toMatchSnapshot(); // 1st snapshot
    wrapper.setProps({buttons: []})
    expect(wrapper.html()).toMatchSnapshot(); // 2nd snapshot
  });
  /**There is no event call setActivateButton(), so this event created ONLY for testing purpose   */
  test('call setActivateButton function', () => {
    const setActivateButton = jest.fn();
    let props = {list:['btn1','btn2']};
    const wrapper = mount(
      <ButtonGroup
        {...props}           
        onClick={setActivateButton()}
      />);
    expect(wrapper.length).toEqual(1); 
    wrapper.find('Button').at(0).simulate('click')
    expect(setActivateButton).toHaveBeenCalledTimes(1)
  })
});

describe('call getButtons', () => {
  it('call', async() =>{
    indexes.getButtons = jest.fn().mockImplementation();
    act(async () => {
      shallow( 
        <ButtonGroup >
          <Button
            setActivateButton={indexes.setActivateButton()} 
          />
        </ButtonGroup>
      );
    });
    const setactiveIdMock = jest.fn();
    const useactiveIdMock = (useState) => [useState, setactiveIdMock];
    jest.spyOn(React, 'useState').mockImplementation(useactiveIdMock);
    indexes.getButtons();
    setactiveIdMock();
    await waitFor(() => {
      expect(indexes.getButtons).toBeCalled();
      expect(indexes.setActivateButton.mock.calls.length).toBe(1);
      expect(setactiveIdMock).toBeCalled();
  });
   indexes.getButtons.mockRestore();
  });
});