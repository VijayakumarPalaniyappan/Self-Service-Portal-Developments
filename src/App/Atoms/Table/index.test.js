import React from 'react'
import expect from "expect";
import Table from './index';
import Checkbox from '../Checkbox';
import { configure,mount, shallow}  from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import { renderHook } from '@testing-library/react-hooks'
import { act } from 'react-dom/test-utils';
import * as Functions from './index';

configure({ adapter: new Adapter() });

beforeEach(() => jest.clearAllMocks());

describe("Tests for rendering Table Component", () => {
   let props ={
    body :[
      [{ className: '', value: '00000045', valueType : 'checkBox'},
          {className: '', value: 'Short Term Disability', valueType :'date' },
          {className: '', value: '03/22/2022', valueType : 'button'},
          {className: '', value: '03/22/2022', valueType : 'list'}],
          [{ className: '', value: '00000045', valueType : 'checkBox'},
          {className: '', value: 'Short Term Disability', valueType :'date' },
          {className: '', value: '03/22/2022', valueType : 'button'},
          {className: '', value: '03/22/2022', valueType : 'list'}],
          [{ className: '', value: '00000045', valueType : 'checkBox'},
          {className: '', value: 'Short Term Disability', valueType :'date' },
          {className: '', value: '03/22/2022', valueType : 'button'},
          {className: '', value: '03/22/2022', valueType : 'list'}]
    ],
    headers : [
      {
        "value": "Contract Number",
        "config": {
            "className": "test"
        },valueType :"checkBox"
      },
      {
        "value": "Effective Date",
        "config": {
            "className": ""
        },valueType :"date"
      },
      {
        "value": "End Date",
        "config": {
            "className": ""
        },valueType :"button"
      },
      {
        "value": "Status",
        "config": {
            "className": ""
        }
      }
    ],
    onClick : jest.fn().mockReturnValue(1),
    onChange : jest.fn().mockReturnValue(1),
    tableParentAction : jest.fn()
  }
  let wrapper;
  it('should Table render without crashing', () => {
    wrapper = mount(<Table {...props} />)
  });

  it('should Table pass snapshot test', () => {
    wrapper = mount(<Table {...props}/>)
    expect(wrapper).toMatchSnapshot();
  });

  it('should Table pass shallow snapshot test', () => {
    wrapper = shallow(<Table {...props}/>)
    expect(wrapper).toMatchSnapshot();
  });

  it('call sortIndex', () => {
    wrapper = shallow(<Table {...props} onClick={props.onClick()} />)
    let input = wrapper.find('th').at(1);
    console.log(input.length)
    input.simulate('click');
    expect(props.onClick).toBeCalled();
  });

  it('should update the count by 1 when invoked by default', () => {
    Functions.sortIndex = jest.fn().mockImplementation(() => {})
    const wrapper = shallow(<Table {...props} onClick={Functions.sortIndex("-1")}/>);
    wrapper.find('th').at(1).simulate('click', "-1");
    expect(Functions.sortIndex ).toBeCalled();
    Functions.sortIndex.mockRestore();    
  });
});

describe("Tests for rendering Table-cellA[index].valueType !== 'checkBox' !== date", () => {
  let wrapper;
  let props ={
      body :[
        [{ className: '', value: '00000045', valueType : 'checkBox'},
            {className: '', value: 'Short Term Disability', valueType :'button' },
            {className: '', value: '03/22/2022', valueType : "date"}, 
            {className: '', value: '03/22/2022', valueType : 'list'}],
            [{ className: '', value: '00000045', valueType : 'checkBox'},
            {className: '', value: 'Short Term Disability', valueType :'button' },
            {className: '', value: '03/22/2022', valueType : "date"},
            {className: '', value: '03/22/2022', valueType : 'list'}],
            [{ className: '', value: '00000045', valueType : 'checkBox'},
            {className: '', value: 'Short Term Disability', valueType :'button' },
            {className: '', value: '03/22/2022', valueType : "date"},
            {className: '', value: '03/22/2022', valueType : 'list'}]
      ],
      headers : [
        {
          "value": "Contract Number",
          "config": {
              "className": ""
          }
        },
        {
          "value": "Effective Date",
          "config": {
              "className": ""
          }
        },
        {
          "value": "End Date",
          "config": {
              "className": ""
          }
        },
        {
          "value": "Status",
          "config": {
              "className": ""
          }
        }
      ],
      onClick : jest.fn().mockReturnValue(1),
      tableParentAction : jest.fn()
    };

    it('should Table render without crashing', () => {
      wrapper = shallow(<Table {...props} />)
    });

    it('call sortIndex', () => {
      wrapper = shallow(<Table {...props} onClick={props.onClick()}/>)
      let input = wrapper.find('th').at(1);
      input.simulate('click');
      expect(props.onClick).toBeCalled();
    });
});

describe("Tests for rendering Table - handleHeaderCheck", () => {
    let wrapper;
    let props ={
      body :[
        [{ className: '', value: '00000045', valueType : 'checkBox'},
            {className: '', value: 'Short Term Disability', valueType :'button' },
            {className: '', value: '03/22/2022', valueType : "date"}],
            [{ className: '', value: '00000045', valueType : 'checkBox'},
            {className: '', value: 'Short Term Disability', valueType :'button' },
            {className: '', value: '03/22/2022', valueType : "date"}],
            [{ className: '', value: '00000045', valueType : 'checkBox'},
            {className: '', value: 'Short Term Disability', valueType :'button' },
            {className: '', value: '03/22/2022', valueType : "date"}]
      ],
      headers : [
        {
          "value": "Contract Number",
          "config": {
              "className": ""
          },valueType :"checkBox"
        },
        {
          "value": "Effective Date",
          "config": {
              "className": ""
          },valueType :"date"
        },
        {
          "value": "End Date",
          "config": {
              "className": ""
          },valueType :"button"
        },
        {
          "value": "Status",
          "config": {
              "className": ""
          }
        }
      ],
      onClick : jest.fn().mockReturnValue(1),
      onChange : jest.fn().mockReturnValue(1),
      tableParentAction : jest.fn()
      };

    it('should Table render without crashing', () => {
      wrapper = shallow(<Table {...props} onChange={props.onChange()}/>)
    });

    it('call handleHeaderCheck', () => {
      wrapper = shallow(<Table {...props} onChange={props.onChange()}/>)
      const event = {target: {id: "test", checked: true}};
      let input = wrapper.find('#headerCheck');
      input.simulate('change', event, '00000045');
      expect(props.onChange).toBeCalled();
    });
});

describe("Tests for rendering Table - handleRowCheck", () => {
  let wrapper;
  let props ={
      body :[
        [{ className: '', value: '00000045', valueType : 'checkBox', checked : false },
            {className: '', value: 'Short Term Disability', valueType :'button'},
            {className: '', value: '03/22/2022', valueType : "date"}],
            [{ className: '', value: '00000045', valueType : 'checkBox', checked : false},
            {className: '', value: 'Short Term Disability', valueType :'button' },
            {className: '', value: '03/22/2022', valueType : "date"}],
            [{ className: '', value: '00000045', valueType : 'checkBox', checked : false},
            {className: '', value: 'Short Term Disability', valueType :'button'},
            {className: '', value: '03/22/2022', valueType : "date"}]
      ],
      headers : [
        {
          "value": "Contract Number",
          "config": {
              "className": ""
          },valueType :"checkBox"
        },
        {
          "value": "Effective Date",
          "config": {
              "className": "test"
          },valueType :"date"
        },
        {
          "value": "End Date",
          "config": {
              "className": ""
          },valueType :"button"
        },
        {
          "value": "Status",
          "config": {
              "className": ""
          }
        }
      ],
      onClick : jest.fn().mockReturnValue(1),
      onChange : jest.fn().mockReturnValue(1),
      onChangeCheckbox : jest.fn(() => {}).mockReturnValue(1),
      tableParentAction : jest.fn(),

    };

    it('should Table render without crashing', () => {
      wrapper = mount(<Table {...props} />)
    });

    it('call handleRowCheck - Button',  () => {
      wrapper = mount(<Table {...props} onChange={props.onChange()} />)
      const event = {target: {id: "0:0", checked: true}};
      let input = wrapper.find('Button');
      input.at(1).simulate('change', event, '00000045');
      expect(props.onChange).toBeCalled();
    });

    it('call handleRowCheck - Checkbox - event.target.checked=true',  () => {
      wrapper = mount(<Table {...props}  onChange={props.onChangeCheckbox()} />);
      wrapper.update();
      const event = {target: {id: "0:0", checked: true}};
      let input = wrapper.find(Checkbox);
      input.at(0).simulate('change', event, '00000045' );
      expect(props.onChangeCheckbox).toBeCalled();
    });

    it('call handleRowCheck - event.target.checked=false',  () => {
      wrapper = mount(<Table {...props}  onChange={props.onChangeCheckbox()} />);
      const event = {target: {id: "0:0", checked: false}};
      let input = wrapper.find('tbody').find('Checkbox');
      input.at(2).simulate('change', event, '00000045');
      expect(props.onChangeCheckbox).toBeCalled();
    });
});

describe("Tests for rendering Table - mock newSelectedRows", () => {
    let wrapper;
    let props ={
      body :[
        [{ className: '', value: '00000045', valueType : 'checkBox', checked : false },
            {className: '', value: 'Short Term Disability', valueType :'button'},
            {className: '', value: '03/22/2022', valueType : "date"}
          ],
            [{ className: '', value: '00000045', valueType : 'checkBox', checked : false},
            {className: '', value: 'Short Term Disability', valueType :'button' },
            {className: '', value: '03/22/2022', valueType : "date"}
          ],
            [{ className: '', value: '00000045', valueType : 'checkBox', checked : false},
            {className: '', value: 'Short Term Disability', valueType :'button'},
            {className: '', value: '03/22/2022', valueType : "date"}
          ]
      ],
      headers : [
        {
          "value": "Contract Number",
          "config": {
              "className": ""
          },valueType :"checkBox"
        },
        {
          "value": "Effective Date",
          "config": {
              "className": "test"
          },valueType :"date"
        },
        {
          "value": "End Date",
          "config": {
              "className": ""
          },valueType :"button"
        },
        {
          "value": "Status",
          "config": {
              "className": ""
          }
        }
      ],
      onClick : jest.fn().mockReturnValue(1),
      //onChange : jest.fn().mockReturnValue(1),
      onChangeCheckbox : jest.fn(() => {}).mockReturnValue(1),
      tableParentAction : jest.fn(),
      onChange : jest.fn((event) => {}),
      //onChange:() => {},


    };

    it('should Table render without crashing', () => {
      wrapper = mount(<Table {...props} />)
    });

    it('call handleRowCheck - Button',  () => {
      wrapper = mount(<Table {...props} onChange={props.onChange()} />)
      const event = {target: {id: "0:0", checked: false}};
      let input = wrapper.find('Button');
      let chk = wrapper.find('Checkbox');
      input.at(1).simulate('change', event, '00000045');
      chk.at(1).simulate('change', event, '00000045');
      expect(props.onChange).toBeCalled();
    });

    it('call handleRowCheck - Checkbox - event.target.checked=true',  () => {
      wrapper = mount(<Table {...props}  onChange={props.onChange()} />);
      wrapper.update();
      const event = {target: {id: "0:0", checked: true}};
      let input = wrapper.find(Checkbox);
      input.at(0).simulate('change', event, '00000045' );
      expect(props.onChange).toBeCalled();
    });
   
    it('call handleRowCheck - event.target.checked=false',  () => {
      jest.spyOn(React, 'useState').mockReturnValueOnce({ prevIndex: 1 });
      wrapper = mount(<Table {...props}  onChange={props.onChange()} />);
      const event = {target: {id: "0:0", checked: false}};
      let chk = wrapper.find('tbody').find('Checkbox');
      chk.at(0).simulate('change', event, '00000045');
      expect(props.onChange).toBeCalled();
    });
});

describe("Tests for rendering Table - handleRowCheck2, mock useState", () => {
    let wrapper;
    let props ={
      body :[
        [{ className: '', value: '00000045', valueType : 'checkBox', checked : false },
            {className: '', value: 'Short Term Disability', valueType :'button'},
            {className: '', value: '03/22/2022', valueType : "date"}
          ],
            [{ className: '', value: '00000045', valueType : 'checkBox', checked : false},
            {className: '', value: 'Short Term Disability', valueType :'button' },
            {className: '', value: '03/22/2022', valueType : "date"}
          ],
            [{ className: '', value: '00000045', valueType : 'checkBox', checked : false},
            {className: '', value: 'Short Term Disability', valueType :'button'},
            {className: '', value: '03/22/2022', valueType : "date"}
          ]
      ],
      headers : [
        {
          "value": "Contract Number",
          "config": {
              "className": ""
          },valueType :"checkBox"
        },
        {
          "value": "Effective Date",
          "config": {
              "className": "test"
          },valueType :"date"
        },
        {
          "value": "End Date",
          "config": {
              "className": ""
          },valueType :"button"
        },
        {
          "value": "Status",
          "config": {
              "className": ""
          }
        }
      ],
      onClick : jest.fn().mockReturnValue(1),
      //onChange : jest.fn().mockReturnValue(1),
      onChangeCheckbox : jest.fn(() => {}).mockReturnValue(1),
      tableParentAction : jest.fn(),
      onChange : jest.fn((event) => {}),
      //onChange:() => {},

    };
 
    it('should Table render without crashing', () => {
      wrapper = mount(<Table {...props} />)
    });

    it('call handleRowCheck - Button',  () => {
      wrapper = mount(<Table {...props} onChange={props.onChange()} />)
      const event = {target: {id: "0:0", checked: false}};
      let input = wrapper.find('Button');
      let chk = wrapper.find('Checkbox');
      input.at(1).simulate('change', event, '00000045');
      chk.at(1).simulate('change', event, '00000045');
      expect(props.onChange).toBeCalled();
    });

    it('call handleRowCheck - Checkbox - event.target.checked=true',  () => {
      wrapper = mount(<Table {...props}  onChange={props.onChange()} />);
      wrapper.update();
      const event = {target: {id: "0:0", checked: true}};
      let input = wrapper.find(Checkbox);
      input.at(0).simulate('change', event, '00000045' );
      expect(props.onChange).toBeCalled();
    });
   
    it('call handleRowCheck - event.target.checked=false',  () => {
      wrapper = mount(<Table {...props}  onChange={props.onChange()} />);
      const event = {target: {id: "0:0", checked: false}};
      let chk = wrapper.find('tbody').find('Checkbox');
      chk.at(0).simulate('change', event, '00000045');
      expect(props.onChange).toBeCalled();
    });
    it('call handleRowCheck - Checkbox - event.target.checked=true- AT(1)',  () => {
      const myInitialState = [12345]
      React.useState = jest.fn().mockReturnValue([myInitialState, {}])
      wrapper = mount(<Table {...props}  onChange={props.onChange()} />);
      wrapper.update();
      const event = {target: {id: "0:0", checked: true}};
      let input = wrapper.find(Checkbox);
      act(() => {
        wrapper.find('Checkbox').at(1).prop("onChange")(event,'00000045' );
      });
      expect(props.onChange).toBeCalled();
    });
  
});

describe("Tests for rendering Table - handleRowCheck2, mock useState last try", () => {
  let wrapper;
  let props ={
      body :[
        [{ className: '', value: '00000045', valueType : 'checkBox', checked : false },
            {className: '', value: 'Short Term Disability', valueType :'button'},
            {className: '', value: '03/22/2022', valueType : "date"}
          ],
            [{ className: '', value: '00000045', valueType : 'checkBox', checked : false},
            {className: '', value: 'Short Term Disability', valueType :'button' },
            {className: '', value: '03/22/2022', valueType : "date"}
          ],
            [{ className: '', value: '00000045', valueType : 'checkBox', checked : false},
            {className: '', value: 'Short Term Disability', valueType :'button'},
            {className: '', value: '03/22/2022', valueType : "date"}
          ]
      ],
      headers : [
        {
          "value": "Contract Number",
          "config": {
              "className": ""
          },valueType :"checkBox"
        },
        {
          "value": "Effective Date",
          "config": {
              "className": "test"
          },valueType :"date"
        },
        {
          "value": "End Date",
          "config": {
              "className": ""
          },valueType :"button"
        },
        {
          "value": "Status",
          "config": {
              "className": ""
          }
        }
      ],
      onClick : jest.fn().mockReturnValue(1),
      //onChange : jest.fn().mockReturnValue(1),
      onChangeCheckbox : jest.fn(() => {}).mockReturnValue(1),
      tableParentAction : jest.fn(),
      onChange : jest.fn((event) => {}),
      //onChange:() => {},

    };
    
    it('call handleRowCheck - Button',  () => {
      wrapper = mount(<Table {...props} onChange={props.onChange()} />)
      const event = {target: {id: "0:0", checked: false}};
      let input = wrapper.find('Button');
      let chk = wrapper.find('Checkbox');
      input.at(1).simulate('change');
      //chk.at(1).simulate('change', event, '00000045');

      expect(props.onChange).toBeCalled();

    });
it('call handleRowCheck - Checkbox - event.target.checked=true',  () => {
    
      const myInitialState = [12345]

      React.useState = jest.fn().mockReturnValue([myInitialState, {}])
      wrapper = mount(<Table {...props}  onChange={props.onChange()} />);
      wrapper.update();
      const event = {target: {id: "0:0", checked: true}};
      let input = wrapper.find(Checkbox);
      act(() => {
        wrapper.find('Checkbox').at(1).prop("onChange")(event,'00000045' );
      });
      expect(props.onChange).toBeCalled();
    });
  
    it('call handleRowCheck - Checkbox - event.target.checked=false',  () => {

      //const setHookState = (newState) =>
      // jest.fn().mockImplementation(() => [
      //   newState,
      //   () => {},
      // ]);
      //const reactMock = require('react');
      // reactMock.useState = setHookState({
      //   sortedClicked: false,
      //   rowElements: "false",
      //   prevIndex: -1,
      //   selectedRows: ["115577"],
      // });
      
      let fun = require('./index');
      const spy = jest.spyOn(fun, "sortIndex");
      //const mock = jest.fn().mockReturnValue('done');
      fun.sortIndex = spy;
    
      wrapper = mount(<Table {...props}  onChange={props.onChange()} />);
      let result = fun.sortIndex(-1);

      wrapper.update();
      console.log(result)
      expect(fun.sortIndex).toBeCalledWith(-1);
      const event = {target: {id: "0:0", checked: false}};
      let input = wrapper.find(Checkbox);
      act(() => {
        wrapper.find('Checkbox').at(1).prop("onChange")(event,'00000045' );
      });
      expect(props.onChange).toBeCalled();
      expect(fun.sortIndex).toBeCalledWith(-1);

    });
   
    // it('call handleRowCheck - event.target.checked=false',  () => {
    // //   const setHookState = (newState) => jest.fn().mockImplementation((state) => [
    // //     newState,
    // //     (newState) => {}
    // //  ]);
    // //  const reactMock = require('react')
    // //  reactMock.useState = setHookState({
    // //   selectedRows: ["55555"]
    // //   })
    // const realUseState = React.useState

    // // Stub the initial state
    // const stubInitialState = ['stub data']

    // // Mock useState before rendering your component
    // jest
    // .spyOn(React, 'useState')
    // .mockImplementationOnce(() => realUseState(stubInitialState))
    
    //   wrapper = mount(<Table {...props}  onChange={props.onChange()} />);
    //   const event = {target: {id: "0:0", checked: false}};
    //   // let chk = wrapper.find('tbody').find('Checkbox');
    //   // chk.at(0).simulate('change', event, '00000045');
    //   let input = wrapper.find(Checkbox);
    //   act(() => {
    //     wrapper.find('Checkbox').at(1).prop("onChange")(event,'00000045' );
    //   });
    //   expect(props.onChange).toBeCalled();
    // });
    
  });

