import React from 'react';
import { configure, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import StatementCard from './index';
configure({ adapter: new Adapter() });

describe("Tests for rendering StatementCard Component", () => {
  let props ={ 
    result:[
      {
        id : "homePage.quickLinks",
        element : {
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
      },
    ],
    element : {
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
    },
  };
    
   
  let wrapper;
  it('should StatementCard render without crashing', () => {
    wrapper = shallow(<StatementCard  {...props}/>)
  });

  it('should StatementCard pass snapshot test', () => {
    wrapper = shallow(<StatementCard  {...props}/>)
    expect(wrapper).toMatchSnapshot();
  });
});

