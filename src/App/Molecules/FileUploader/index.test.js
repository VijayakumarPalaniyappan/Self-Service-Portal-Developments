import React from 'react'

import { configure, mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import FileUpload from './index';

configure({ adapter: new Adapter() });


describe("Tests for rendering FileUpload Component", () => {
    let wrapper;
    let props = {
        element: {
            config:{
                uploadErrorMessage:"test", 
                parentSubmit: {label: "test"},
                processButton: {label: "test"}
            },
        },
        parentSubmit: jest.fn()
    }
    it('should render without crashing', async() => {
      shallow(<FileUpload {...props}/>);
    });
    
    it('should pass shallow snapshot test', async() => {
        shallow(<FileUpload  {...props} />);
        expect(wrapper).toMatchSnapshot();
    });

    it('should call onClick()', async() => {
        wrapper = shallow(<FileUpload {...props} onSubmit={props.parentSubmit()}/>);
        console.log(wrapper.debug())
        wrapper.find('Formik').simulate('submit');
    });
})