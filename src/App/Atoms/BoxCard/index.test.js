import React from 'react';
import { configure, shallow} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import BoxCard from './index';

configure({ adapter: new Adapter() });

const helper = require("./test.helper.json");

describe("Tests for rendering BoxCard Component", () => {
  const cardMembers =  [
      { cardElements: 
        [
          {labelClassName:"labelClassName"},
          {contentClassName:"contentClassName"}
        ],  
        cardConfig:{className:"testClassOne"}
      }
  ]
  
    let wrapper;
  it('should BoxCard render without crashing', () => {
      wrapper = shallow( 
        <BoxCard 
          cardMembers = {cardMembers}
        />
      );
  });

  it('should BoxCard pass snapshot test', () => {
    const cardMembers =  [
      { cardElements: 
        [
          {labelClassName:"labelClassName"},
          {contentClassName:"contentClassName"}
        ], 
        cardConfig:{className:"testClassOne"}
      }
    ];

    wrapper = shallow(
      <BoxCard 
        cardMembers = {cardMembers}
      />
    );
    expect(wrapper).toMatchSnapshot();
  });

  it('should BoxCard render elements', async () => {
    const cardMembers =  [
      { cardElements: 
        [
          {labelClassName:"labelClassName"},
          {contentClassName:"contentClassName"}
        ], 
        cardConfig:{className:"testClassOne"}
      }
    ];
  
    wrapper = shallow(  
     <BoxCard 
      id = {helper.box.id}
      name = {helper.box.name}
      value = {helper.box.value}
      cardMembers = {cardMembers}
      />
    );
    let document = wrapper.find('.row p-3 px-md-3');
    expect(document).toHaveLength(1);
  });
});
