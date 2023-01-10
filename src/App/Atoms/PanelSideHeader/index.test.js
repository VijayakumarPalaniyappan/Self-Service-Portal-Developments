import React from 'react';
import { configure,mount} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import Banner from './index';
import PanelSideHeader from './index';

configure({ adapter: new Adapter() });

const helper = require("./test.helper.json");

describe("Tests for rendering PanelSideHeader Component", () => {
  test('should PanelSideHeader render with legalName props', () => {
    const inputWrapper = mount(
      <PanelSideHeader
        label={helper.label.legalName}
      /> );
    expect(inputWrapper.props().label).toEqual(helper.label.legalName);
    expect(inputWrapper.props().label).not.toEqual(helper.label.currentName);
  });

  test('should PanelSideHeader render with currentName props', () => {
    const inputWrapper = mount(
      <PanelSideHeader
        label={helper.label.currentName}
      /> );
    expect(inputWrapper.props().label).toEqual(helper.label.currentName);
    expect(inputWrapper.props().label).not.toEqual(helper.label.legalName);
  });

  test('should PanelSideHeader render with currentAddress props', async () => {
    const inputWrapper = mount(
      <PanelSideHeader
        label={helper.label.currentAddress}
      /> );
    expect(inputWrapper.props().label).toEqual(helper.label.currentAddress);
    expect(inputWrapper.props().label).not.toEqual(helper.label.newAddress);
  });

  test('should PanelSideHeader render with newAddress props', () => {
    const inputWrapper = mount(
      <PanelSideHeader
        label={helper.label.newAddress}
      /> );
    expect(inputWrapper.props().label).toEqual(helper.label.newAddress);
    expect(inputWrapper.props().label).not.toEqual(helper.label.currentAddress);
  });
})
