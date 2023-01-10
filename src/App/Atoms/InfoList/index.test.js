import React from 'react';
import { render} from '@testing-library/react';
import { configure, mount} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import InfoList  from './index';

configure({ adapter: new Adapter() });

const helper = require("./test.helper.json");

describe("Tests for rendering InfoList Component", () => {
  const inputWrapper = mount(<InfoList list={helper}/> );
  test('should InfoList render with props', () => {
    expect(inputWrapper.props().list).toEqual(helper);
  });

  test('should render correct list items values from props', () => {
    const { getAllByRole } = render(<InfoList  list={helper} />)
    const listItems = getAllByRole('listitem');
    expect(listItems).toHaveLength(3);
    expect(helper).toEqual(
      expect.arrayContaining([
        expect.objectContaining({label: "Amount Billed"}),
        expect.objectContaining({value: "$5,500.00"})
      ])
    )
    expect(listItems.length).toBe(helper.length)
  });
})
