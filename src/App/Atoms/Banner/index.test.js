import React from 'react';
import { configure,mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import Banner from './index';
import Image from '../Image';

configure({ adapter: new Adapter() });

const helper = require("./test.helper.json");

describe("Tests for rendering Banner Component", () => {
  let wrapper;
  it('should Banner render without crashing', () => {
    wrapper = mount(  
     <Banner 
      desktop={helper.banner.desktop}
      mobile={helper.banner.mobile}
      tablet={helper.banner.tablet}/>
  );
  });

  it('should Banner pass snapshot test', () => {
    wrapper = shallow(
      <Banner 
        desktop={helper.banner.desktop}
        mobile={helper.banner.mobile}
        tablet={helper.banner.tablet}/>
    )
    expect(wrapper).toMatchSnapshot();
  });

  it("includes one div", () => {
    const wrapper = mount(<Banner 
      desktop={helper.banner.desktop}
      mobile={helper.banner.mobile}
      tablet={helper.banner.tablet}/>
    );
    expect(wrapper.find("div").length).toEqual(1);
  });
  
  test('should Banner render with props', async () => {
    const inputWrapper = mount(
      <Banner
        desktop={helper.banner.desktop}
        mobile={helper.banner.mobile}
        tablet={helper.banner.tablet}/>
    );
    expect(inputWrapper.props().desktop).toEqual(helper.banner.desktop);
    expect(inputWrapper.props().mobile).toEqual(helper.banner.mobile);
    expect(inputWrapper.props().tablet).toEqual(helper.banner.tablet);
  });
 
  test('should tablet has specific width', async () => {
    const inputWrapper = mount(
    <Banner
      filename={helper.banner.tablet}
      width={768}/> 
    );
    expect(inputWrapper.props().filename).toBe(helper.banner.tablet);
    expect(inputWrapper.props().width).toBeLessThanOrEqual(922);
    expect(inputWrapper.props().width).toBeGreaterThanOrEqual(768);
  });

  test('should tablet has correct width', async () => {
    const inputWrapper = mount(
    <Banner
      filename={helper.banner.tablet}
      width={768 } /> 
    );
    expect(inputWrapper.props().filename).not.toBe(helper.banner.mobile);
    expect(inputWrapper.props().width).not.toBeGreaterThanOrEqual(922);
    expect(inputWrapper.props().width).not.toBeLessThan(768);
  })

  test('should mobile has specific width', async () => {
    const inputWrapper = mount(
    <Banner
      filename={helper.banner.mobile}
      width={700 }/> 
    );
    expect(inputWrapper.props().filename).toBe(helper.banner.mobile);
    expect(inputWrapper.props().width).toBeLessThan(768);
  });

  test('should mobile has correct width', async () => {
    const inputWrapper = mount(
    <Banner
      filename={helper.banner.mobile}
      width={700 } /> 
    );
    expect(inputWrapper.props().filename).not.toBe(helper.banner.tablet);
    expect(inputWrapper.props().width).not.toBeGreaterThanOrEqual(768);
  });

  test('should desktp has specific width', async () => {
    const inputWrapper = mount(
    <Banner
      filename={helper.banner.desktop}
      width={923 } /> 
    );
    expect(inputWrapper.props().filename).toBe(helper.banner.desktop);
    expect(inputWrapper.props().width).toBeGreaterThan(922);
  });

  test('should desktop has correct width', async () => {
    const inputWrapper = mount(
    <Banner
      filename={helper.banner.desktop}
      width={923 }/> 
    );
    expect(inputWrapper.props().filename).not.toBe(helper.banner.tablet);
    expect(inputWrapper.props().width).not.toBeLessThanOrEqual(922);
  });

  test('should Image render for mobile', async () => {
    wrapper = mount(
    <Banner
      filename={helper.banner.mobile}
      width={700 }  /> 
    );
    wrapper.update();
    console.log(wrapper.html())
    expect(wrapper.find(Image)).toBeTruthy();
  });

  test('should Image render for tablet', async () => {
    wrapper = mount(
    <Banner
      filename={helper.banner.tablet}
      width={800 } /> 
    );
    wrapper.update();
    console.log(wrapper.html())
    expect(wrapper.find(Image)).toBeTruthy();
  });

  test('should Image render for desktop', async () => {
    wrapper = mount(
    <Banner
      filename={helper.banner.desktop}
      width={800 }/> 
    );
    wrapper.update();
    expect(wrapper.find(Image).length).toBe(0);
  });

  test('addEventListener/removeEventListener called inside useEffect', async() => {
    jest.spyOn(React, 'useEffect').mockImplementation((f) => f());
    
    const setWidth = jest.fn();
    const updateWidth = jest.fn();

    const removeSpy = jest.spyOn(window, 'removeEventListener').mockImplementationOnce();
    const addSpy = jest.spyOn(window, 'addEventListener').
          mockImplementationOnce((f) => removeSpy('resize', updateWidth(setWidth())));
 
    wrapper = mount(<Banner />);
    window.addEventListener('resize', updateWidth(setWidth()));
    global.dispatchEvent(new Event('resize'));
    wrapper.update();

    expect(addSpy).toHaveBeenCalled();
    expect(setWidth).toBeCalled();
    expect(updateWidth).toBeCalled();

    wrapper.unmount();

    expect(removeSpy).toHaveBeenCalled();
  });
})
