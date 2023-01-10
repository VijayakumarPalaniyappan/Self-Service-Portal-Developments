/** Fire all events on same time. Nedd to check with Govendhan */
import React from 'react';
import { configure, shallow } from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import FileDownloader from './index';

configure({ adapter: new Adapter() });

describe("Tests for FileDownloader", () => {
  it('should FileDownloader render without crashing', () => {
    shallow(<FileDownloader  />);
  });
   
  it('should FileDownloader pass snapshot test', () => {
    const wrapper = shallow(<FileDownloader  />);
    expect(wrapper).toMatchSnapshot();
  });
})
