import React from 'react'
import { configure, shallow, mount} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import DotProgressBar from './index';


configure({ adapter: new Adapter() });

let props = require('./test.helper.json');


describe("Tests for rendering DotProgressBar Component", () => {
  
    it('should render without crashing', async() => {
        mount( 
            <DotProgressBar {...props}/>
        );
    });

    it('should pass shallow snapshot test', async() => {
        const wrapper = shallow(
          <DotProgressBar  {...props} />);
        expect(wrapper).toMatchSnapshot();
    });

    
})
 