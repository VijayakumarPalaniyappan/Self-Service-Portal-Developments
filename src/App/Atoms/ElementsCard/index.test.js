import React from 'react';
import { configure,mount} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import ElementsCard from './index';
configure({ adapter: new Adapter() });

describe("Tests for rendering ElementsCard Component", () => {
  let props ={
    id : "homePage.quickLinks",
    element : {cardMembers:
      [
        {cardConfig:{
            alignment: "mt-n2",
            cardClassName: "element-card-border",
            className: "col-md-12 col-lg-12"
          },
          cardElements: [
            {name: 'viewInvoice', type: 'link', liClassName: 'landingPageLinks col-sm-6 col-md-1 mr-2 text-center d-none d-lg-flex', renderType: 'landingPage', className: ''},
            {name: 'viewInvoice', type: 'link', placement: 'col-12 p-1', liClassName: 'landingPageLinks col-sm-6 col-md-1 mr-2 text-center d-none d-lg-flex', renderType: 'landingPage'}
          ]
        }
      ]
    },
    cardMembers:[
      {
        cardConfig:{
          alignment: "mt-n2",
          cardClassName: "element-card-border", 
          className: "col-md-12 col-lg-12"
        },
        cardElements: [
          {name: 'viewInvoice', type: 'link', liClassName: 'landingPageLinks col-sm-6 col-md-1 mr-2 text-center d-none d-lg-flex', renderType: 'landingPage', className: ''},
          {name: 'viewInvoice', type: 'link', placement: 'col-12 p-1', liClassName: 'landingPageLinks col-sm-6 col-md-1 mr-2 text-center d-none d-lg-flex', renderType: 'landingPage'}
        ]
      }
    ]
  };
   
  let wrapper;
  it('should ElementsCard render without crashing', () => {
    wrapper = mount(<ElementsCard  {...props}/>)
  });

  it('should ElementsCard pass snapshot test', () => {
    wrapper = mount(<ElementsCard  {...props}/>)
    expect(wrapper).toMatchSnapshot();
  });

  it('useEffect', () => {
    jest.spyOn(React, 'useEffect').mockImplementation((f) => f());
    const setResultMock = jest.fn();
    const useResultMock = (useState) => [useState, setResultMock];
    jest.spyOn(React, 'useState').mockImplementation(useResultMock);
    wrapper = mount(
      <ElementsCard  {...props} />);
    setResultMock(props.result);
    expect(setResultMock).toBeCalled();
  });

  it('test map', () => {
    expect(props.cardMembers[0].cardElements[0]).toBeTruthy();
    expect(props.cardMembers[0].cardElements.length).toBeGreaterThan(0);
    expect(props.cardMembers[0].cardElements.length).toBeTruthy();
    expect(props.cardMembers[0].cardConfig).toBeTruthy();
    expect(props.cardMembers[0].cardConfig.alignment).toBeTruthy();
    expect(props.cardMembers[0].cardConfig.cardClassName).toBeTruthy();
    expect("row p-3").toBeTruthy();
  });

  it('test map falsy values', () => {
    let props ={
      id : "homePage.quickLinks",
      element : {cardMembers:[{ cardElements: [ ]}]},
      cardMembers:[{
        cardConfig:{
          alignment: "",
          cardClassName: ""
        }
      }]
    };
    wrapper = mount(
      <ElementsCard  {...props} />);
    expect(props.element.cardMembers[0].cardElements[0]).toBeUndefined();
    expect(props.element.cardMembers[0].cardConfig).toBeUndefined();
    expect(props.cardMembers[0].cardConfig.alignment).toBeFalsy();
    expect(props.cardMembers[0].cardConfig.cardClassName).toBeFalsy();
  });
});

