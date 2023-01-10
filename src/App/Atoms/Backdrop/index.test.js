/** Fire all events on same time. Nedd to check with Govendhan */
import React from 'react';
import { configure, shallow } from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import Backdrop from './index';

configure({ adapter: new Adapter() });

let wrapper;
  describe("Tests for Backdrop", () => {
    it('should Backdrop render without crashing', () => {
       shallow(<Backdrop  />);
    });
   
    it('should Backdrop pass snapshot test', () => {
      const wrapper = shallow(<Backdrop  />);
      expect(wrapper).toMatchSnapshot();
    });
})
