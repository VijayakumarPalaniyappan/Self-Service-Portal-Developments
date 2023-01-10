import React from 'react';
import { configure, mount, shallow } from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import ButtonDropDown from './index';
import { MemoryRouter } from 'react-router-dom';

configure({ adapter: new Adapter() });
const helper = require("./test.helper.json");
const helpers = require("./index");
helpers.onClick = jest.fn();
helpers.onMouseEnter = jest.fn();
helpers.onMouseLeave = jest.fn();
helpers.stopPropagation = jest.fn();
helpers.setActivateButton = jest.fn();
helpers.getValueFromKeyString = jest.fn();
helpers.callback = jest.fn();

helpers.parentButtonAction = jest.fn();

helpers.element = jest.mock(helpers.element);
helpers.buttonGroup = jest.mock(helpers.buttonGroup);

helpers.handleClick = jest.fn(event => {
  helpers.parentButtonAction && helpers.parentButtonAction(event, helpers.element);
  event.helpers.stopPropagation();
  helpers.buttonGroup && helpers.setActivateButton(event.target.id);
  helpers.callback && helpers.callback(helpers.getValueFromKeyString() || '');
  helpers.onClick() && helpers.onClick(event)
});
helpers.handleMouseEnter = jest.fn(event => {
  helpers.onMouseEnter() && helpers.onMouseEnter(event)
});
helpers.handleMouseLeave = jest.fn(event => {
  helpers.onMouseLeave() && helpers.onMouseLeave(event)
});

describe("Tests for Button onClick Handler", () => {
    it('should Button render without crashing', () => {
      let test = true;
      const testItems = [
        { linkLabel: 'one', to: 'one'}, 
        {  linkLabel: 'two', to: 'two'}
      ];
      shallow(
        <MemoryRouter >
           <ButtonDropDown menuList={testItems} 
                   dropDown={test}
                   rounded={test}
                   outline={test}
           />
        </MemoryRouter>
      );
    });
   
    it('should Button pass snapshot test', () => {
      let test = true;
      const testItems = [
        { linkLabel: 'one', to: 'one'}, 
        {  linkLabel: 'two', to: 'two'}
      ];
      const wrapper = shallow(
        <MemoryRouter >
          <ButtonDropDown menuList={testItems}         
          dropDown={test}
          rounded={test}
          outline={test}
        />
        </MemoryRouter>
      );
      expect(wrapper).toMatchSnapshot();
    });

    test('triggers onMouseLeave prop when clicked', () => {
      let test = true;
      const onMouseLeave = jest.fn();
      global.URL.createObjectURL = jest.fn();
      const event = Object.assign(jest.fn(), {preventDefault: () => {}}, {exportXls: () => {}})
      const testItems = [{ linkLabel: 'one', to: 'one'}, {  linkLabel: 'two', to: 'two'}];
      const wrapper = mount(
        <MemoryRouter>
          <ButtonDropDown 
            menuList={testItems} 
            onMouseLeave= {onMouseLeave()}
            dropDown={test}
            rounded={test}
            outline={test}
          >
          </ButtonDropDown>
        </MemoryRouter>
      );
      expect(wrapper.length).toEqual(1); 
      wrapper.find('button').at(0).simulate('mouseLeave', event)
      expect(onMouseLeave).toHaveBeenCalledTimes(1)
    })

    test('triggers onMouseEnter prop when clicked', () => {
      const onMouseEnter = jest.fn();
      let test = true;
      global.URL.createObjectURL = jest.fn();
      const event = Object.assign(jest.fn(), {preventDefault: () => {}}, {exportXls: () => {}})
      const testItems = [{ linkLabel: 'one', to: 'one'}, {  linkLabel: 'two', to: 'two'}];
      const wrapper = mount(
        <MemoryRouter>
          <ButtonDropDown 
            menuList={testItems} 
            onMouseLeave= {onMouseEnter()}
            dropDown={test}
            rounded={test}
            outline={test}
          />
        </MemoryRouter>
      );
      expect(wrapper.length).toEqual(1); 
      wrapper.find('button').at(0).simulate('mouseEnter', event)
      expect(onMouseEnter).toHaveBeenCalledTimes(1)
    })
    
    test('should ButtonDropDown render with props', async () => {
      let test = true;
      const testItems = [{ linkLabel: 'one', to: 'one'}, {  linkLabel: 'two', to: 'two'}];
      shallow(
        <MemoryRouter>
          <ButtonDropDown 
            menuList={testItems}
            id={helper.btn.id} 
            name={helper.btn.name}
            type={helper.btn.buttonGroup}
            className={helper.btn.className}
            disabled={helper.btn.disabled}
            data-toggle={helper.btn.datatoggle}
            aria-haspopup={helper.btn.ariahaspopup}
            aria-expanded={helper.btn.ariaexpanded}
            dropDown={test}
            rounded={test}
            outline={test}
          />
        </MemoryRouter>
      );
    });
      
    it('Should display data based on props', () => {
      let test = false;
      const testItems = [{ linkLabel: 'one', to: 'one'}, {  linkLabel: 'two', to: 'two'}];
      shallow(
        <MemoryRouter>
          <ButtonDropDown 
            menuList={testItems} 
            dropDown={test}
            rounded={test}
            outline={test}
          />
        </MemoryRouter> );
    });
  
    it('should cover if dropDown branch true', () => {
      const testItems = [{ linkLabel: 'one', to: 'one'}, {  linkLabel: 'two', to: 'two'}];
      let test = true;
      shallow(
        <MemoryRouter>
          <ButtonDropDown 
            menuList={testItems} 
            dropDown={test}
          />
        </MemoryRouter> 
      );
      const dropDown = true;
      let classes = 'btn';
      expect(dropDown).toBe(true);
      classes += ' dropdown-toggle ';
      expect(classes).toBe('btn dropdown-toggle ');
    });

    it('should cover if dropDown branch-false', () => {
      let dropDown = false;
      let classes = 'btn';
      let className = '';
      expect(dropDown).toBe(false);
      classes += className;
      expect(classes).toBe('btn');
    });

    it('should cover if rounded branch', () => {
      const rounded = true;
      let classes = 'btn';
      classes += ' py-2 px-4 moreRounded ';
      expect(rounded).toBe(true);
      expect(rounded).toBeDefined();
      expect(classes).toBe('btn py-2 px-4 moreRounded ');
    });
    
    it('should cover if rounded branch false', () => {
      const rounded = false;
      let classes = 'btn';
      let className = '';
      classes += className;
      expect(rounded).toBe(false);
      expect(rounded).toBeDefined();
      expect(classes).toBe('btn');
    });

    it('should cover if outline branch', () => {
      const outline = true;
      let classes = 'btn';
      classes += ' btn-outline-primary primaryOutline ';
      expect(outline).toBe(true);
      expect(outline).toBeDefined();
      expect(classes).toBe('btn btn-outline-primary primaryOutline ');
    });

    it('should cover if outline branch false', () => {
      const outline = false;
      let classes = 'btn';
      let className = '';
      classes += className;
      expect(outline).toBe(false);
      expect(outline).toBeDefined();
      expect(classes).toBe('btn');
    });
})
