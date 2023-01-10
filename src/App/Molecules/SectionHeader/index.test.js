import React from 'react'

import { configure, mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import SectionHeader from './index';
import * as $ from 'jquery';
import { createMemoryHistory } from 'history';
import { Link, MemoryRouter } from 'react-router-dom';
configure({ adapter: new Adapter() });

window.$ = jest.fn().mockImplementation(() => {
    return {
       modal: jest.fn()
     }
  });
const setup = {appConfig: jest.fn()}
Object.defineProperty(window, 'setup', setup);

describe("Tests for rendering SectionHeader Component - no target", () => {
    let wrapper;
    let props = {
        "leftcolumnclass": "An image",
        "rightColumnClass": "An image",
        "sectionHeaderButtons": [{target: "", toggle: "test", icon: "hero_img_landing_tablet.png", label: "test", carat: "test"}, "two"],
        "stpClick": true,
        "breadcrumbs": [{to:"test", text: "test"}],
        "setModelSubmitSuccess" : jest.fn()
    };

    it('should render without crashing', () => {
        $.fn.modal = jest.fn();
        shallow(<SectionHeader {...props}/>);
    });
    
    it('should pass shallow snapshot test', () => {
        $.fn.modal = jest.fn();
        shallow(<SectionHeader  {...props} />);
    expect(wrapper).toMatchSnapshot();
    });

    it('should call modalShowHide()', () => {
        $.fn.modal = jest.fn();
        const history = createMemoryHistory();
        history.push('/');
        wrapper = mount( 
            <MemoryRouter >
                <SectionHeader {...props} onClick={()=>jest.fn()}/>
            </MemoryRouter >
            );
        wrapper.find('Button').at(0).prop("onClick")(); 

        //wrapper.find('Button').at(0).simulate('click');
    });
});



describe("Tests for rendering SectionHeader Component", () => {
    let wrapper;
    let props = {
        "leftcolumnclass": "An image",
        "rightColumnClass": "An image",
        "sectionHeaderButtons": [{target: "test", toggle: "test", icon: "hero_img_landing_tablet.png", label: "test", carat: "test"}, "two"],
        "stpClick": true,
        "breadcrumbs": [{to:"test", text: "test"}],
        "setModelSubmitSuccess" : jest.fn()
    }
    it('should render without crashing', () => {
        $.fn.modal = jest.fn();
        shallow(<SectionHeader {...props}/>);
    });
    
    it('should pass shallow snapshot test', () => {
        $.fn.modal = jest.fn();
        shallow(<SectionHeader  {...props} />);
    expect(wrapper).toMatchSnapshot();
    });

    it('should call modalShowHide()', () => {
        $.fn.modal = jest.fn();
        let modalShowHide  = jest.fn();
        wrapper = shallow(  
            <SectionHeader {...props} onClick={modalShowHide()}/>
        );
        wrapper.find('Button').at(0).simulate('click');
        expect(modalShowHide).toBeCalled();
    });
})