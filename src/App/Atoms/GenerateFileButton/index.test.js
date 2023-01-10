import React from 'react';
import { configure,mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import GenerateFileButton from './index';

configure({ adapter: new Adapter() });

let wrapper;
describe("Tests for rendering GenerateFileButton Component", () => {
  it('should GenerateFileButton render without crashing', () => {
    wrapper = shallow (<GenerateFileButton />);
  });

  it('should Icon pass snapshot test', () => {
    wrapper = shallow(<GenerateFileButton />);
    expect(wrapper).toMatchSnapshot();
  });

  it('should GenerateFileButton with correct props', () => {
    wrapper = mount(<GenerateFileButton title="upload"/>);
    expect(wrapper.props().title).toEqual("upload");
  });

  it("expects to render Button Component", () => {
    const props = {
      onClick: jest.fn(event => {})
    } 
    const wrapper = shallow(<GenerateFileButton {...props} />);
    const childCard = wrapper.find("Button");
    expect(childCard.length).toEqual(1); 
  });
  
  test('triggers onClick prop when clicked', () => {
    const props = {
      onClick: jest.fn()
      } 
    global.URL.createObjectURL = jest.fn();
    const event = Object.assign(jest.fn(), {preventDefault: () => {}}, {exportXls: () => {}})
    const wrapper = shallow(<GenerateFileButton {...props} />);
    const childCard = wrapper.find("Button");
    expect(childCard.length).toEqual(1); 
    wrapper.find('Button').simulate('click', event)
  })
})
