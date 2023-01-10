import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { configure } from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import Button from './index';

configure({ adapter: new Adapter() });

  describe("Tests for Button onClick Handler", () => {
    test('should render ender Cancel Button and calls handleCancelClick() when Button clicked', () => {
      const handleCancelClick =  jest.fn(() => console.log('handle cancel'));
      const handleContactUsMouseEnter =  jest.fn(() => console.log('handle Contact Us enter'));
      const handleContactUsMouseLeave =  jest.fn(() => console.log('handle Contact Us leave'));
      const cancelProps   ={   
                          "children" : 'Cancel', 
                          "onClick" : ()=> handleCancelClick(), 
                          "onMouseEnter" : ()=> handleContactUsMouseEnter(), 
                          "onMouseLeave" : ()=> handleContactUsMouseLeave()
                        }
      render(
        <Button 
          onClick={cancelProps.onClick}  
          onMouseEnter={cancelProps.onMouseEnter}  
          onMouseLeave={cancelProps.onMouseLeave}  
          data-testid={cancelProps.children} > 
          {cancelProps.children}
        </Button>
      ) 
      fireEvent.click(screen.getByTestId(cancelProps.children));
      fireEvent.mouseEnter(screen.getByTestId(cancelProps.children));
      fireEvent.mouseLeave(screen.getByTestId(cancelProps.children));
      expect(handleCancelClick).toHaveBeenCalledTimes(1);
      expect(handleContactUsMouseEnter).toHaveBeenCalledTimes(1);
      expect(handleContactUsMouseLeave).toHaveBeenCalledTimes(1);
      expect(handleCancelClick).not.toHaveBeenCalledTimes(0);
      expect(handleContactUsMouseEnter).not.toHaveBeenCalledTimes(0);
      expect(handleContactUsMouseLeave).not.toHaveBeenCalledTimes(0);
      expect(screen.getByTestId(cancelProps.children)).toBeInTheDocument();
    })

    test('Render Next Button and calls handleNextClick() when Button clicked', () => {
      const handleNextClick =  jest.fn(() => console.log('handle next'));
      const handleContactUsMouseEnter =  jest.fn(() => console.log('handle Contact Us enter'));
      const handleContactUsMouseLeave =  jest.fn(() => console.log('handle Contact Us leave'));
      const nextProps   ={   
                          "children" : 'Next', 
                          "onClick" : ()=> handleNextClick(), 
                          "onMouseEnter" : ()=> handleContactUsMouseEnter(), 
                          "onMouseLeave" : ()=> handleContactUsMouseLeave()
                        }
      render(
        <Button 
          onClick={nextProps.onClick}  
          onMouseEnter={nextProps.onMouseEnter}  
          onMouseLeave={nextProps.onMouseLeave}  
          data-testid={nextProps.children} > 
          {nextProps.children}
        </Button>
      )
      fireEvent.click(screen.getByTestId(nextProps.children));
      fireEvent.mouseEnter(screen.getByTestId(nextProps.children));
      fireEvent.mouseLeave(screen.getByTestId(nextProps.children));
      expect(handleNextClick).toHaveBeenCalledTimes(1);
      expect(handleContactUsMouseEnter).toHaveBeenCalledTimes(1);
      expect(handleContactUsMouseLeave).toHaveBeenCalledTimes(1);
      expect(handleNextClick).not.toHaveBeenCalledTimes(0);
      expect(handleContactUsMouseEnter).not.toHaveBeenCalledTimes(0);
      expect(handleContactUsMouseLeave).not.toHaveBeenCalledTimes(0);
      expect(screen.getByTestId(nextProps.children)).toBeInTheDocument();
    })

    test('Render About Us Button and calls handleAboutUsClick() when Button clicked', () => {
      const handleAboutUsClick =  jest.fn(() => console.log('handle About Us'));
      const handleContactUsMouseEnter =  jest.fn(() => console.log('handle Contact Us enter'));
      const handleContactUsMouseLeave =  jest.fn(() => console.log('handle Contact Us leave'));
      const aboutUsProps   ={   
                          "children" : 'ABOUT US', 
                          "onClick" : ()=> handleAboutUsClick(), 
                          "onMouseEnter" : ()=> handleContactUsMouseEnter(), 
                          "onMouseLeave" : ()=> handleContactUsMouseLeave()
                        }
      render(
        <Button 
          onClick={aboutUsProps.onClick}  
          onMouseEnter={aboutUsProps.onMouseEnter}  
          onMouseLeave={aboutUsProps.onMouseLeave}  
          data-testid={aboutUsProps.children} > 
          {aboutUsProps.children}
        </Button>
      )
      fireEvent.click(screen.getByTestId(aboutUsProps.children));
      fireEvent.mouseEnter(screen.getByTestId(aboutUsProps.children));
      fireEvent.mouseLeave(screen.getByTestId(aboutUsProps.children));
      expect(handleAboutUsClick).toHaveBeenCalledTimes(1);
      expect(handleContactUsMouseEnter).toHaveBeenCalledTimes(1);
      expect(handleContactUsMouseLeave).toHaveBeenCalledTimes(1);
      expect(handleAboutUsClick).not.toHaveBeenCalledTimes(0);
      expect(handleContactUsMouseEnter).not.toHaveBeenCalledTimes(0);
      expect(handleContactUsMouseLeave).not.toHaveBeenCalledTimes(0);
      expect(screen.getByTestId(aboutUsProps.children)).toBeInTheDocument();
  })

  test('Render Contact Us Button and calls handleContactUsClick() when Button clicked', () => {
    const handleContactUsClick =  jest.fn(() => console.log('handle Contact Us'));
    const handleContactUsMouseEnter =  jest.fn(() => console.log('handle Contact Us enter'));
    const handleContactUsMouseLeave =  jest.fn(() => console.log('handle Contact Us leave'));

    const contactUsProps   ={   
                          "children" : 'CONTACT US', 
                          "onClick" : ()=> handleContactUsClick(), 
                          "onMouseEnter" : ()=> handleContactUsMouseEnter(), 
                          "onMouseLeave" : ()=> handleContactUsMouseLeave()
                        }
    render(
      <Button 
        onClick={contactUsProps.onClick}  
        onMouseEnter={contactUsProps.onMouseEnter}  
        onMouseLeave={contactUsProps.onMouseLeave}  
        data-testid={contactUsProps.children} > 
        {contactUsProps.children}
      </Button>
      )
      fireEvent.click(screen.getByTestId(contactUsProps.children));
      fireEvent.mouseEnter(screen.getByTestId(contactUsProps.children));
      fireEvent.mouseLeave(screen.getByTestId(contactUsProps.children));
      expect(handleContactUsClick).toHaveBeenCalledTimes(1);
      expect(handleContactUsMouseEnter).toHaveBeenCalledTimes(1);
      expect(handleContactUsMouseLeave).toHaveBeenCalledTimes(1);
      expect(handleContactUsClick).not.toHaveBeenCalledTimes(0);
      expect(handleContactUsMouseEnter).not.toHaveBeenCalledTimes(0);
      expect(handleContactUsMouseLeave).not.toHaveBeenCalledTimes(0);
      expect(screen.getByTestId(contactUsProps.children)).toBeInTheDocument();
  })
})
