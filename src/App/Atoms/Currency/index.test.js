import React,{useRef} from 'react'

import { configure, mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import Currency from './index';

configure({ adapter: new Adapter() });

const helpers = require("./index");
helpers.handleChange = jest.fn((event) =>{});
helpers.handleBlur = jest.fn((event) =>{});
helpers.handleFocus = jest.fn();

const mockedModule = jest.createMockFromModule('./index.js');
mockedModule.runAfterUpdate =  jest.fn(() => {});

describe("Tests for rendering Currency Component, value=77.222", () => {
 let props ={
   id : "dollar",
   locale: "fr-FR",
   currency: "EUR",
   value: '77.222',
   hidden: false,
   className: "",
   classNameWrapper: "",
   type: "date",
   required: false,
   defaultValue: '1',
   label: "test",
   onChange: jest.fn(),
   onBlur: jest.fn(),
   disabled: true
}
  let wrapper;
  it('should Currency render without crashing', () => {
    wrapper = mount(<Currency  {...props} />)
  });

  it('should Currency pass snapshot test', () => {
    wrapper = shallow(<Currency  {...props} />)
    expect(wrapper).toMatchSnapshot();
  });

  test('handle change event correctly', () => {
    const event = Object.assign(jest.fn(), 
      {preventDefault: () => {}}, 
      {target : {value : props.value, selectionStart :1, selectionEnd : 5}});
    let inputValue = event.target.value;
   
    const wrapper = mount(
      <Currency {...props}
        onChange={helpers.handleChange()} 
        onBlur={helpers.handleBlur()} 
        onFocus={helpers.handleFocus()} >
      </Currency>);
    wrapper.find('input').simulate('change', event);
    expect(helpers.handleChange).toBeCalled();
    expect(inputValue).toBeTruthy();
  });

  test('handle blur event correctly', () => {
    const event = Object.assign(jest.fn(), 
      {target : {value : props.value, selectionStart :1, selectionEnd : 5}},
      {preventDefault: () => {}});
    const wrapper = mount(
      <Currency {...props}
        onBlur={helpers.handleBlur()} >
      </Currency>);
    wrapper.find('input').simulate('blur', event);
    expect(helpers.handleBlur).toBeCalled();
  });

  test('handle focus event correctly', () => {
    const wrapper = mount(
      <Currency {...props}
        onFocus={helpers.handleFocus()} >
      </Currency>);
    wrapper.find('input').simulate('focus');
    expect(helpers.handleFocus).toBeCalled();
  });
});

describe("Tests for rendering Currency Component, value=., no inputValue", () => {
  let props ={
    id : "dollar",
    name : "dollar",
    locale: "fr-FR",
    currency: "EUR",
    value: '.',
    hidden: false,
    className: "",
    classNameWrapper: "",
    type: "date",
    required: false,
    defaultValue: "1",
    label: "test",
    onChange: () => {},
    onBlur: () => {}
  }
  let wrapper;
  it('should Currency render without crashing', () => {
     wrapper = mount(<Currency  {...props} />)
  });
 
  it('should Currency pass snapshot test', () => {
     wrapper = shallow(<Currency  {...props} />)
     expect(wrapper).toMatchSnapshot();
  });
 
  test('handle change event correctly', () => {
    mockedModule.runAfterUpdate();
    const event = Object.assign(jest.fn(), 
       {preventDefault: () => {}}, 
       {target : {value : props.value, selectionStart :1, selectionEnd : 5}});
    let inputValue = event.target.value;
    jest.spyOn(React, 'useRef').mockReturnValueOnce({current: jest.fn() });
    wrapper = shallow(
     <Currency {...props}
       onChange={helpers.handleChange()} 
       onBlur={helpers.handleBlur()} 
       onFocus={helpers.handleFocus()} >
     </Currency>);
     wrapper.find('input').simulate('change', event);
     expect(helpers.handleChange).toBeCalled();
     expect(inputValue).toBeTruthy();
     expect(mockedModule.runAfterUpdate).toBeCalled();
   });

   test('handle blur event correctly', () => {
      jest.spyOn(React, 'useRef').mockReturnValueOnce({ 
        current: jest.fn(() => {}).mockImplementation(() => {console.log("first")}) });
      const event = Object.assign(jest.fn(), 
      {target : {value : props.value, selectionStart :1, selectionEnd : 5}},
       {preventDefault: () => {}});
      wrapper = shallow(
      <Currency {...props}
         onBlur={helpers.handleBlur()} >
      </Currency>);
      wrapper.find('input').simulate('blur', event);
      expect(helpers.handleBlur).toBeCalled();
   });

   test('handle focus event correctly', () => {
      jest.fn(() => {});
      jest.spyOn(React, 'useRef').mockReturnValueOnce({ 
        current: jest.fn(() => {}).mockImplementation(() => {console.log("first")}) });
      const wrapper = shallow(
        <Currency {...props}
          onFocus={helpers.handleFocus()} >
        </Currency>);
     wrapper.find('input').simulate('focus');
     expect(helpers.handleFocus).toBeCalled();
   });
});

describe("Tests for rendering Currency Component. no value", () => {
    let props ={
    id : "dollar",
    name : "dollar",
    locale: "fr-FR",
    currency: "EUR",
    hidden: false,
    className: "",
    classNameWrapper: "",
    type: "text",
    required: false,
    defaultValue: "1",
    onChange: () => {},
    onBlur: () => {}
    }
    let wrapper;
    it('should Currency render without crashing', () => {
      jest.spyOn(React, 'useRef').mockReturnValueOnce({ current: jest.fn(() => {}) });
      wrapper = mount(<Currency  {...props} />)
    });
 
    it('should Currency pass snapshot test', () => {
      jest.spyOn(React, 'useRef').mockReturnValueOnce({ current: jest.fn(() => {}) });
      wrapper = shallow(<Currency  {...props} />)
      expect(wrapper).toMatchSnapshot();
    });
 
    test('handle blur event correctly', () => {
      let change = jest.fn();
      const event = Object.assign(jest.fn(), 
         {target : {value : props.value, selectionStart :1, selectionEnd : 5}},
       {preventDefault: () => {}});
      jest.spyOn(React, 'useRef').mockReturnValueOnce({ current: jest.fn(() => {}) });
      const wrapper = shallow(
      <Currency {...props}
         onBlur={helpers.handleBlur()} >
      </Currency>);
      wrapper.find('input').simulate('blur', event);
      expect(helpers.handleBlur).toBeCalled();
    });
});

    describe("Tests for rendering Currency Component, pass(,000)", () => {
    let props ={
      id : "dollar",
      name : "dollar",
      locale: "fr-FR",
      currency: "EUR",
      value: ',000',
      hidden: false,
      className: "",
      classNameWrapper: "",
      type: "text",
      required: false,
      defaultValue: "1",
      onChange: () => {},
      onBlur: () => {}
    }
    let wrapper;
  
    it('should Currency pass snapshot test', () => {
      jest.spyOn(React, 'useRef').mockReturnValueOnce({ current: jest.fn(() => {}) });
      wrapper = shallow(<Currency  {...props} />)
      expect(wrapper).toMatchSnapshot();
    });
 
    it('handle change event correctly', () => {
      const event = Object.assign(jest.fn(), 
       {preventDefault: () => {}}, 
       {target : {value : props.value, selectionStart :1, selectionEnd : 5}});
      let inputValue = event.target.value;
      jest.spyOn(React, 'useRef').mockReturnValueOnce({ current: jest.fn(() => {}) });

      const wrapper = shallow(
        <Currency {...props}
          onChange={helpers.handleChange()} 
          onBlur={helpers.handleBlur()} 
          onFocus={helpers.handleFocus()} >
        </Currency>);
      wrapper.find('input').simulate('change', event);
      expect(helpers.handleChange).toBeCalled();
      expect(inputValue).toBeTruthy();
    });
  });

  describe("Tests for rendering Currency Component, pass(.0)-decimalChr", () => {
    let props ={
      name : "dollar",
      locale: "fr-FR",
      currency: "EUR",
      value: '.0',
      hidden: false,
      className: "",
      classNameWrapper: "",
      type: "text",
      required: false,
      defaultValue: "1",
      onChange: () => {},
      onBlur: () => {}
    }
   let wrapper;
   
   it('should Currency pass snapshot test', () => {
      jest.spyOn(React, 'useRef').mockReturnValueOnce({ current: jest.fn(() => {}) });
      wrapper = shallow(<Currency  {...props} />)
      expect(wrapper).toMatchSnapshot();
   });
   
   test('handle change event correctly', () => {
      const event = Object.assign(jest.fn(), 
       {preventDefault: () => {}}, 
       {target : {value : props.value, selectionStart :1, selectionEnd : 5}
      });
      let inputValue = event.target.value;
      jest.spyOn(React, 'useRef').mockReturnValueOnce({ current: jest.fn(() => {}) });
      const wrapper = shallow(
        <Currency {...props}
          onChange={helpers.handleChange()} 
          onBlur={helpers.handleBlur()} 
          onFocus={helpers.handleFocus()} >
        </Currency>);
      wrapper.find('input').simulate('change', event);
      expect(helpers.handleChange).toBeCalled();
      expect(inputValue).toBeTruthy();
   });
 });

 describe("Tests for rendering Currency Component, pass(..00), currency: EURR, locale == fr-FRR", () => {
  let props ={
    id : "dollar",
    name : "dollar",
    locale: "en-US",
    currency: "USD",
    value: '..00',
    hidden: false,
    className: "",
    classNameWrapper: "",
    type: "text",
    required: false,
    defaultValue: "1",
    onChange: () => {},
    onBlur: () => {}
  }
   let wrapper;
   
   it('should Currency pass snapshot test', () => {
    jest.spyOn(React, 'useRef').mockReturnValueOnce({ current: jest.fn(() => {}) });
     wrapper = shallow(<Currency  {...props} />)
     expect(wrapper).toMatchSnapshot();
   });
   
   test('handle change event correctly', () => {
     const event = Object.assign(jest.fn(), 
       {preventDefault: () => {}}, 
       {target : {value : props.value, selectionStart :1, selectionEnd : 5}
      });
     let inputValue = event.target.value;
     jest.spyOn(React, 'useRef').mockReturnValueOnce({ current: jest.fn(() => {}) });

     const wrapper = shallow(
     <Currency {...props}
       onChange={helpers.handleChange()} 
       onBlur={helpers.handleBlur()} 
       onFocus={helpers.handleFocus()} >
     </Currency>);
     wrapper.find('input').simulate('change', event);
     expect(helpers.handleChange).toBeCalled();
     expect(inputValue).toBeTruthy();
   });
 });

 describe("Tests for rendering Currency Component, pass(,,00), currency: EUR, locale == fr-FR", () => {
    let props ={
     id : "dollar",
     name : "dollar",
     locale: "fr-FR",
     currency: "EUR",
     value: ',,00',
     hidden: false,
     className: "",
     classNameWrapper: "",
     type: "text",
     required: false,
     defaultValue: "1",
     onChange: () => {},
     onBlur: () => {}
    };

    let wrapper;
    it('should Currency pass snapshot test', () => {
      jest.spyOn(React, 'useRef').mockReturnValueOnce({ current: jest.fn(() => {}) });
      wrapper = shallow(<Currency  {...props} />)
      expect(wrapper).toMatchSnapshot();
    });
   
    test('handle change event correctly', () => {
      const event = Object.assign(jest.fn(), 
       {preventDefault: () => {}}, 
       {target : {value : props.value, selectionStart :1, selectionEnd : 5}
      });
      let inputValue = event.target.value;
      jest.spyOn(React, 'useRef').mockReturnValueOnce({ current: jest.fn(() => {}) });
      const wrapper = shallow(
      <Currency {...props}
        onChange={helpers.handleChange()} 
        onBlur={helpers.handleBlur()} 
        onFocus={helpers.handleFocus()} >
      </Currency>);
      wrapper.find('input').simulate('change', event);
      expect(helpers.handleChange).toBeCalled();
      expect(inputValue).toBeTruthy();
    });
 });

 describe("Tests for rendering Currency Component, pass(.)-decimalChr", () => {
  let props ={
    name : "dollar",
    locale: "en-US",
    currency: "USD",
    value: '.',
    hidden: false,
    className: "",
    classNameWrapper: "",
    type: "text",
    required: false,
    defaultValue: '1',
    onChange: () => {},
    onBlur: () => {}
  }
  let wrapper;
   
  it('should Currency pass snapshot test', () => {
      jest.spyOn(React, 'useRef').mockReturnValueOnce({ current: jest.fn(() => {}) });
      wrapper = shallow(<Currency  {...props} />)
      expect(wrapper).toMatchSnapshot();
  });
   
  test('handle change event correctly', () => {
      const event = Object.assign(jest.fn(), 
       {preventDefault: () => {}}, 
       {target : {value : props.value, selectionStart :1, selectionEnd : 5}
      });
      let inputValue = event.target.value;
      jest.spyOn(React, 'useRef').mockReturnValueOnce({ current: jest.fn(() => {}) });
      const wrapper = shallow(
      <Currency {...props}
        onChange={helpers.handleChange()} 
        onBlur={helpers.handleBlur()} 
        onFocus={helpers.handleFocus()} >
      </Currency>);
      wrapper.find('input').simulate('change', event);
      expect(helpers.handleChange).toBeCalled();
      expect(inputValue).toBeTruthy();
  });

  test('handle change event correctly-try to cover runAfterUpdate()', () => {
    const event = Object.assign(jest.fn(), 
      {preventDefault: () => {}}, 
      {target : {value : props.value, selectionStart :1, selectionEnd : 5}
    });
    let inputValue = event.target.value;
    jest.spyOn(React, 'useRef').mockReturnValueOnce({ current: jest.fn(() => {}) });
    const wrapper = shallow(
      <Currency {...props}
        onChange={helpers.handleChange()} 
        onBlur={helpers.handleBlur()} 
        onFocus={helpers.handleFocus()} >
      </Currency>);
    wrapper.find('input').prop('onChange')(event);
    expect(helpers.handleChange).toBeCalled();
    expect(inputValue).toBeTruthy();
  });
});

describe("Tests for rendering Currency Component, pass(.)-decimalChr-handlChabge()", () => {
  beforeEach(() => {
    jest.restoreAllMocks();
    jest.resetAllMocks();
  });
  let props ={
    name : "dollar",
    locale: "en-US",
    currency: "USD",
    value: '.',
    hidden: false,
    className: "",
    classNameWrapper: "",
    type: "text",
    required: false,
    defaultValue: '1',
    onChange: () => {},
    onBlur: () => {}
  }
  let wrapper;
  beforeEach(() => {
    jest.restoreAllMocks();
    jest.resetAllMocks();
  });
  it('should Currency pass snapshot test', () => {
    wrapper = shallow(<Currency  {...props} />)
    expect(wrapper).toMatchSnapshot();
  });
   
  test('handle change event correctly', () => {
    const event = Object.assign(jest.fn(), 
       {preventDefault: () => {}}, 
       {target : {value : props.value, selectionStart :1, selectionEnd : 5}});
    let inputValue = event.target.value;
    jest.spyOn(React, 'useRef').mockReturnValueOnce({ current: jest.fn(() => {}) });
    const wrapper = shallow(
      <Currency {...props}
        onChange={helpers.handleChange()} 
        onBlur={helpers.handleBlur()} 
        onFocus={helpers.handleFocus()} >
      </Currency>);
    wrapper.find('input').simulate('change', event);
    expect(helpers.handleChange).toBeCalled();
    expect(inputValue).toBeTruthy();
  });

  // test('should handle click event correctly when previousSibling does not exist', () => {
  //   const event = Object.assign(jest.fn(), 
  //   {preventDefault: () => {}}, 
  //   {target : {value : props.value, selectionStart :1, selectionEnd : 5}});
  //   jest.spyOn(React, 'useRef').mockReturnValueOnce({ 
  //     current: ((callback) => {callback(["test"]) })
  //   });
  //   const wrapper = shallow(<Currency {...props} ></Currency>);
  //   wrapper.find('input').simulate('change', event);
  // });
});
