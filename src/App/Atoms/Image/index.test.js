import React from 'react';
import { configure,mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import Image  from './index';

configure({ adapter: new Adapter() });

const helper = require("./test.helper.json");
describe('foo test', () => {
  test('should return ReactComponent', () => {
    let props = { 
      imgSrc: 'hero_img_landing_tablet.png' , 
      filename:'hero_img_landing_tablet.png',
      isLeftLabel : true,
      label : "test"
    };
    let wrapper = shallow(<Image {...props} />);
    console.log(wrapper.html())
  });

  test('should return ReactComponentFail', () => {
    let props = { imgSrc: '' };
    shallow(<Image {...props} />);
  });
});
