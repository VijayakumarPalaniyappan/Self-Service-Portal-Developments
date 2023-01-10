import React from 'react';
import { configure,mount} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import Banner from './index';

configure({ adapter: new Adapter() });

const helper = require("./test.helper.json");

describe("Tests for rendering FormPanel Component", () => {
  test('should FormPanel render with Contact Person props', () => {
    const inputWrapper = 
    mount(
      <Banner
        header={helper.contactPerson.header}
      /> 
    );
    expect(inputWrapper.props().header).toEqual(helper.contactPerson.header);
    expect(inputWrapper.props().header).not.toEqual(helper.contactPerson.footer);
  });
 
  test('should FormPanel render with Bank Account props', () => {
    const inputWrapper = 
    mount(
      <Banner
        header={helper.bankAccount.header}
      /> 
    );
    expect(inputWrapper.props().header).toEqual(helper.bankAccount.header);
    expect(inputWrapper.props().header).not.toEqual(helper.bankAccount.footer);
  });
})
