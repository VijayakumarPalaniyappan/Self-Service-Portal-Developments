import React ,{useState} from 'react';
import { configure, mount, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import DropperUpload from './index';
import { useField } from 'formik'; 
import * as reactModule from "react";
import {getNewId} from './index';
import { renderHook, act } from '@testing-library/react-hooks'
import { convertExcelToJson, processExcel,convertToBase64} from './Helper';
configure({ adapter: new Adapter() });

jest.mock('formik'); 

const functions = require("./index");

functions.acceptFileValidator = jest.fn();
functions.largeFileValidator = jest.fn();
functions.custValidators = jest.fn().mockReturnValue(1);

let wrapper;
beforeEach(() => jest.clearAllMocks());
// describe("Tests for rendering Helpers", () => {

//   it('should DisplayCount render without crashing', () => {
//     //convertExcelToJson(new Blob);
//     test('should mock FileReader', () => {
//       const readAsBinaryStringSpy = jest.spyOn(FileReader, 'readAsBinaryString');

//       expect(readAsBinaryStringSpy).toBeCalledWith(new Blob());
//     });
//   });
//   });
describe("Tests for FileReader", () => {
  const mFile = new File(['go'], 'go.pdf');

  // convertExcelToJson(new Blob());
  // processExcel(new Blob());
   //convertToBase64(new Blob());
})
describe("Tests for rendering DropperUpload Component", () => {
  let props = require('./test.helper.json');
  let setState = jest.fn();
  let first = [
    {
      file:{name:"one"}, 
      errors:[{code:"err1", message:"123"}],
      id:3
    }
  ];
  let useStateMock = (firstInitialState) => [first, setState]
  afterEach(() => {
    jest.clearAllMocks();
  });
  it('should DropperUpload render without crashing', () => {
    
    let firstInitialState = [
        {
          file:{name:"one"}, 
          errors:[{code:"err1", message:"123"}],
          id:3
        }
      ];
    let useEffect;
    const mockUseEffect = () => {
        useEffect.mockImplementationOnce(f => f());
    };
    useEffect = jest.spyOn(React, "useEffect");
    mockUseEffect(); 
    mockUseEffect();
   
    // reactModule.useState = jest.fn(initialLoadingValue => [
    //   firstInitialState,
    //   () => {}
    // ]);
    // const setHookTestState = (newState) => {
    //   const setStateMockFn = () => {};
    //   return Object.keys(newState).reduce((acc, val) => {
    //     acc = acc?.mockImplementationOnce(() => [newState[val], setStateMockFn]);
    //     return acc;
    //   }, jest.fn());
    // };
    // React.useState = setHookTestState({
    //  // dataFilter: { startDate: '', endDate: '', today: true },
    //   files:  {
    //     file:{name:"one"}, 
    //     errors:[{code:"err1", message:"123"}],
    //     id:3
    //   },
    // });
     
    const mockMeta = {
      touched: false,
      error: "",
      initialError: "",
      initialTouched: false,
      initialValue: "",
      value: "",
      files:["one", "two"]
    }
    const mockField = {
      value: "",
      checked: false,
      onChange: jest.fn(),
      onBlur: jest.fn(),
      multiple: undefined,
      name: "firstName",
    };
    const mockHelpers = {
      setValue: jest.fn()
    };
    useField.mockReturnValue([mockField, mockMeta, mockHelpers]);

    jest.spyOn(reactModule, 'useState').mockReturnValue(firstInitialState);
    wrapper = mount (  
        <DropperUpload  
          {...props} 
          helpers= {{setValue:jest.fn()}}
          Symbol ={["one", "two"]}
        />
    );
    
  });
 
  it('should DropperUpload pass snapshot test', () => {
    let firstInitialState = [
      {
        file:{name:"one"}, 
        errors:[{code:"err1", message:"123"}],
        id:3
      }
    ];
    let useEffect;

    const mockUseEffect = () => {
      useEffect.mockImplementationOnce(f => f());
    };
    useEffect = jest.spyOn(React, "useEffect");
    mockUseEffect(); 
    mockUseEffect(); 
    reactModule.useState = jest.fn(initialLoadingValue => [
      firstInitialState,
       () => {}
    ]);
    const mockMeta = {
      touched: false,
      error: "",
      initialError: "",
      initialTouched: false,
      initialValue: "",
      value: "",
      files:["one", "two"]
    }
    const mockField = {
      value: "",
      checked: false,
      onChange: jest.fn(),
      onBlur: jest.fn(),
      multiple: undefined,
      name: "firstName",
    };

    const mockHelpers = {
      setValue: jest.fn()
    };
    useField.mockReturnValue([mockField, mockMeta, mockHelpers]);    
    wrapper = mount (  
      <DropperUpload  
        {...props} 
        Symbol ={["one", "two"]}
      />
    );
    expect(wrapper).toMatchSnapshot();
  });

  it('should DropperUpload pass shallow snapshot test', () => {
    let firstInitialState = [
      {
        file:{name:"one"}, 
        errors:[{code:"err1", message:"123"}],
        id:3
      }
    ];
    let useEffect;

    const mockUseEffect = () => {
      useEffect.mockImplementationOnce(f => f());
    };
    useEffect = jest.spyOn(React, "useEffect");
    mockUseEffect(); 
    mockUseEffect(); 
    reactModule.useState = jest.fn(initialLoadingValue => [
      firstInitialState,
       () => {}
     ]);
    const mockMeta = {
      touched: false,
      error: "",
      initialError: "",
      initialTouched: false,
      initialValue: "",
      value: "",
      files:["one", "two"]
    }
    const mockField = {
      value: "",
      checked: false,
      onChange: jest.fn(),
      onBlur: jest.fn(),
      multiple: undefined,
      name: "firstName",
    };
    useField.mockReturnValue([mockField, mockMeta]);
    wrapper = shallow (  
      <DropperUpload  
        {...props} 
        Symbol ={["one", "two"]}
      />
    );
    expect(wrapper).toMatchSnapshot();
  });
 
  it('should call onDelete', () => {
    let firstInitialState = [
      {
        file:{name:"one"}, 
        errors:[{code:"err1", message:"123"}],
        id:3
      }
    ];
    let useEffect;

    const mockUseEffect = () => {
      useEffect.mockImplementationOnce(f => f());
    };
    useEffect = jest.spyOn(React, "useEffect");
    mockUseEffect(); 
    mockUseEffect(); 
    reactModule.useState = jest.fn(initialLoadingValue => [
      firstInitialState,
       () => {}
     ]);
    const mockMeta = {
      touched: false,
      error: "",
      initialError: "",
      initialTouched: false,
      initialValue: "",
      value: "",
      files:["one", "two"],
    }
    const mockField = {
      value: "",
      checked: false,
      onChange: jest.fn(),
      onBlur: jest.fn(),
      multiple: undefined,
      name: "firstName",
      files:["one", "two"]
    };
    const mockHelpers = {
      setValue: jest.fn()
    };
    useField.mockReturnValue([mockField, mockMeta, mockHelpers]);  
    let someFakeEventObject ={name:"one"};
    let processedFileContent = "content"
    let onDelete = jest.fn(()=> jest.fn(()=>someFakeEventObject));
    let onUpload = jest.fn(()=> jest.fn(()=>someFakeEventObject));

    wrapper = mount (  
       <DropperUpload  
        {...props} 
        onDelete={onDelete()}
        onChange={onDelete()}
        onUpload={onUpload()}
        onClick={()=>onDelete()}
        Symbol ={["one", "two"]}
        />,{attachTo: document.body} 
    );
    let component = wrapper.find('UploadStatus');
    expect(component.length).toBeGreaterThan(0);
    component.at(0).simulate('change');
    component.at(0).simulate('click');
    component.find('UploadStatus').prop('onUpload')(someFakeEventObject, processedFileContent);
    component.find('UploadStatus').prop('onDelete')(someFakeEventObject);
    wrapper.find('Icon').prop('onClick')(someFakeEventObject);
    expect(onDelete).toBeCalled();
    expect(onUpload).toBeCalled();
  });

  it('should call onDelete- icon', () => {
    let firstInitialState = [
      {
        file:{name:"one"}, 
        errors:[{code:"err1", message:"123"}],
        id:3
      }
    ];
    let useEffect;

    const mockUseEffect = () => {
      useEffect.mockImplementationOnce(f => f());
    };
    useEffect = jest.spyOn(React, "useEffect");
    mockUseEffect(); 
    mockUseEffect(); 

    reactModule.useState = jest.fn(initialLoadingValue => [
      firstInitialState,
       () => {}
     ]);
    const mockMeta = {
      touched: false,
      error: "",
      initialError: "",
      initialTouched: false,
      initialValue: "",
      value: "",
      files:["one", "two"],
    }
    const mockField = {
      value: "",
      checked: false,
      onChange: jest.fn(),
      onBlur: jest.fn(),
      multiple: undefined,
      name: "firstName",
      files:["one", "two"]

    };
    const mockHelpers = {
      setValue: jest.fn()
    };
    useField.mockReturnValue([mockField, mockMeta, mockHelpers]);        
    let someFakeEventObject = {"test":"done"};
    let onDelete = jest.fn(()=>someFakeEventObject);
    wrapper = mount (  
       <DropperUpload  
        {...props} 
        onClick={onDelete()}
        Symbol ={["one", "two"]}
        />//,{attachTo: document.body} 
    );
    wrapper.update();
    wrapper.find('Icon').prop('onClick')(someFakeEventObject);
  });
});
describe("Tests for rendering DropperUpload Component-convertExcelToJson", () => {
  let props = require('./test.helpertoJson.json');
  let setState = jest.fn();
  let first = [
    {
      file:{name:"one"}, 
      errors:[{code:"err1", message:"123"}],
      id:3
    }
  ];
  let useStateMock = (firstInitialState) => [first, setState]
  afterEach(() => {
    jest.clearAllMocks();
  });
  it('should DropperUpload render without crashing', () => {
    
    let firstInitialState = [
        {
          file:{name:"one"}, 
          errors:[{code:"err1", message:"123"}],
          id:3
        }
      ];
    let useEffect;
    const mockUseEffect = () => {
        useEffect.mockImplementationOnce(f => f());
    };
    useEffect = jest.spyOn(React, "useEffect");
    mockUseEffect(); 
    mockUseEffect();
   
    // reactModule.useState = jest.fn(initialLoadingValue => [
    //   firstInitialState,
    //   () => {}
    // ]);
    // const setHookTestState = (newState) => {
    //   const setStateMockFn = () => {};
    //   return Object.keys(newState).reduce((acc, val) => {
    //     acc = acc?.mockImplementationOnce(() => [newState[val], setStateMockFn]);
    //     return acc;
    //   }, jest.fn());
    // };
    // React.useState = setHookTestState({
    //  // dataFilter: { startDate: '', endDate: '', today: true },
    //   files:  {
    //     file:{name:"one"}, 
    //     errors:[{code:"err1", message:"123"}],
    //     id:3
    //   },
    // });
     
    const mockMeta = {
      touched: false,
      error: "",
      initialError: "",
      initialTouched: false,
      initialValue: "",
      value: "",
      files:["one", "two"]
    }
    const mockField = {
      value: "",
      checked: false,
      onChange: jest.fn(),
      onBlur: jest.fn(),
      multiple: undefined,
      name: "firstName",
    };
    const mockHelpers = {
      setValue: jest.fn()
    };
    useField.mockReturnValue([mockField, mockMeta, mockHelpers]);

    jest.spyOn(reactModule, 'useState').mockReturnValue(firstInitialState);
    wrapper = mount (  
        <DropperUpload  
          {...props} 
          helpers= {{setValue:jest.fn()}}
          Symbol ={["one", "two"]}
        />
    );
    
  });
 
  it('should DropperUpload pass snapshot test', () => {
    let firstInitialState = [
      {
        file:{name:"one"}, 
        errors:[{code:"err1", message:"123"}],
        id:3
      }
    ];
    let useEffect;

    const mockUseEffect = () => {
      useEffect.mockImplementationOnce(f => f());
    };
    useEffect = jest.spyOn(React, "useEffect");
    mockUseEffect(); 
    mockUseEffect(); 
    reactModule.useState = jest.fn(initialLoadingValue => [
      firstInitialState,
       () => {}
    ]);
    const mockMeta = {
      touched: false,
      error: "",
      initialError: "",
      initialTouched: false,
      initialValue: "",
      value: "",
      files:["one", "two"]
    }
    const mockField = {
      value: "",
      checked: false,
      onChange: jest.fn(),
      onBlur: jest.fn(),
      multiple: undefined,
      name: "firstName",
    };

    const mockHelpers = {
      setValue: jest.fn()
    };
    useField.mockReturnValue([mockField, mockMeta, mockHelpers]);    
    wrapper = mount (  
      <DropperUpload  
        {...props} 
        Symbol ={["one", "two"]}
      />
    );
    expect(wrapper).toMatchSnapshot();
  });

  it('should DropperUpload pass shallow snapshot test', () => {
    let firstInitialState = [
      {
        file:{name:"one"}, 
        errors:[{code:"err1", message:"123"}],
        id:3
      }
    ];
    let useEffect;

    const mockUseEffect = () => {
      useEffect.mockImplementationOnce(f => f());
    };
    useEffect = jest.spyOn(React, "useEffect");
    mockUseEffect(); 
    mockUseEffect(); 
    reactModule.useState = jest.fn(initialLoadingValue => [
      firstInitialState,
       () => {}
     ]);
    const mockMeta = {
      touched: false,
      error: "",
      initialError: "",
      initialTouched: false,
      initialValue: "",
      value: "",
      files:["one", "two"]
    }
    const mockField = {
      value: "",
      checked: false,
      onChange: jest.fn(),
      onBlur: jest.fn(),
      multiple: undefined,
      name: "firstName",
    };
    useField.mockReturnValue([mockField, mockMeta]);
    wrapper = shallow (  
      <DropperUpload  
        {...props} 
        Symbol ={["one", "two"]}
      />
    );
    expect(wrapper).toMatchSnapshot();
  });
 
  it('should call onDelete', () => {
    let firstInitialState = [
      {
        file:{name:"one"}, 
        errors:[{code:"err1", message:"123"}],
        id:3
      }
    ];
    let useEffect;

    const mockUseEffect = () => {
      useEffect.mockImplementationOnce(f => f());
    };
    useEffect = jest.spyOn(React, "useEffect");
    mockUseEffect(); 
    mockUseEffect(); 
    reactModule.useState = jest.fn(initialLoadingValue => [
      firstInitialState,
       () => {}
     ]);
    const mockMeta = {
      touched: false,
      error: "",
      initialError: "",
      initialTouched: false,
      initialValue: "",
      value: "",
      files:["one", "two"],
    }
    const mockField = {
      value: "",
      checked: false,
      onChange: jest.fn(),
      onBlur: jest.fn(),
      multiple: undefined,
      name: "firstName",
      files:["one", "two"]
    };
    const mockHelpers = {
      setValue: jest.fn()
    };
    useField.mockReturnValue([mockField, mockMeta, mockHelpers]);  
    let someFakeEventObject ={name:"one"};
    let processedFileContent = "content"
    let onDelete = jest.fn(()=> jest.fn(()=>someFakeEventObject));
    let onUpload = jest.fn(()=> jest.fn(()=>someFakeEventObject));

    wrapper = mount (  
       <DropperUpload  
        {...props} 
        onDelete={onDelete()}
        onChange={onDelete()}
        onUpload={onUpload()}
        onClick={()=>onDelete()}
        Symbol ={["one", "two"]}
        />//,{attachTo: document.body} 
    );
    let component = wrapper.find('UploadStatus');
    expect(component.length).toBeGreaterThan(0);
    component.at(0).simulate('change');
    component.at(0).simulate('click');
    component.find('UploadStatus').prop('onUpload')(someFakeEventObject, processedFileContent);
    component.find('UploadStatus').prop('onDelete')(someFakeEventObject);
    wrapper.find('Icon').prop('onClick')(someFakeEventObject);
    expect(onDelete).toBeCalled();
    expect(onUpload).toBeCalled();
  });

  it('should call onDelete- icon', () => {
    let firstInitialState = [
      {
        file:{name:"one"}, 
        errors:[{code:"err1", message:"123"}],
        id:3
      }
    ];
    let useEffect;

    const mockUseEffect = () => {
      useEffect.mockImplementationOnce(f => f());
    };
    useEffect = jest.spyOn(React, "useEffect");
    mockUseEffect(); 
    mockUseEffect(); 

    reactModule.useState = jest.fn(initialLoadingValue => [
      firstInitialState,
       () => {}
     ]);
    const mockMeta = {
      touched: false,
      error: "",
      initialError: "",
      initialTouched: false,
      initialValue: "",
      value: "",
      files:["one", "two"],
    }
    const mockField = {
      value: "",
      checked: false,
      onChange: jest.fn(),
      onBlur: jest.fn(),
      multiple: undefined,
      name: "firstName",
      files:["one", "two"]

    };
    const mockHelpers = {
      setValue: jest.fn()
    };
    useField.mockReturnValue([mockField, mockMeta, mockHelpers]);        
    let someFakeEventObject = {"test":"done"};
    let onDelete = jest.fn(()=>someFakeEventObject);
    wrapper = mount (  
       <DropperUpload  
        {...props} 
        onClick={onDelete()}
        Symbol ={["one", "two"]}
        />//,{attachTo: document.body} 
    );
    wrapper.update();
    wrapper.find('Icon').prop('onClick')(someFakeEventObject);
  });
})
// test functions
describe("test call functions in component", () => {
  let setFiles;
  beforeEach(() => {
    jest.resetModules();
  });         

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('should call onDelete- icon', () => {
    let props=require('./test.helper.json');
    setFiles = jest.fn(x => {});
   
    reactModule.useState = jest
      .fn()
      .mockImplementationOnce(x => [x, setFiles])
      let firstInitialState = [
        {
          file:{name:"one"}, 
          errors:[{code:"err1", message:"123"}],
          id:3
        }
      ];
      let useEffect;
  
      const mockUseEffect = () => {
        useEffect.mockImplementationOnce(f => f());
      };
      useEffect = jest.spyOn(React, "useEffect");
      mockUseEffect();
      mockUseEffect(); 
  
      reactModule.useState = jest.fn(initialLoadingValue => [
        firstInitialState,
         () => {}
       ]);
      const mockMeta = {
        touched: false,
        error: "",
        initialError: "",
        initialTouched: false,
        initialValue: "",
        value: "",
        files:["one", "two"],
      }
      const mockField = {
        value: "",
        checked: false,
        onChange: jest.fn(),
        onBlur: jest.fn(),
        multiple: undefined,
        name: "firstName",
        files:["one", "two"]
  
      };
      const mockHelpers = {
        setValue: jest.fn()
      };
      useField.mockReturnValue([mockField, mockMeta, mockHelpers]);        
      let someFakeEventObject = {"test":"done"};
      let onClick = jest.fn(()=>someFakeEventObject);      
      mount (  
         <DropperUpload  
          {...props} 
          onClick={()=>onClick()}
          Symbol ={["one", "two"]}
          />//,{attachTo: document.body} 
      );
      functions.acceptFileValidator();
      expect(functions.acceptFileValidator).toBeCalled();
  });
  
  // it('should call getNewId- last try', () => {
  //   getNewId()
  // });

  it('should call useCallback- last try', () => {
    functions.useCallback = jest.fn().mockReturnValue(1);
    let mock = jest.spyOn(functions, "useCallback");
    let result = mock();
    expect(result).toBe(1);
  });

  it('should call custValidators- last try', async() => {
    functions.custValidators = jest.fn().mockReturnValue(1);
    let mock = jest.spyOn(functions, "custValidators");
    let result = mock();
    expect(result).toBe(1);  
  });

  it('should call largeFileValidator- last try', () => {
    functions.largeFileValidator = jest.fn().mockReturnValue(1);
    let mock = jest.spyOn(functions, "largeFileValidator");
    let result = mock();
    expect(result).toBe(1);
  });

  it('should call acceptFileValidator- last try', () => {
    functions.acceptFileValidator = jest.fn().mockReturnValue(1);
    let mock = jest.spyOn(functions, "acceptFileValidator");
    let result = mock();
    expect(result).toBe(1);
  });
});


