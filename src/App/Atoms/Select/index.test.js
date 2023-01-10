import React from 'react';
import { fireEvent,  render, screen } from '@testing-library/react';
import { configure} from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';
import Select from './index';
import * as redux from 'react-redux'
import { Provider } from 'react-redux';
import { combineReducers, createStore } from 'redux';
//import MockJestReducer from '../../../Store/Slices/MockJest';
import { configureStore } from '@reduxjs/toolkit';
import rootReducer from '../../../Store/Slices/reducer';

configure({ adapter: new Adapter() });
const helper = require("./test.helper.json");
//const mockStore = configureStore([]);

describe("Tests for rendering Select Component", () => {
    let store;
    beforeEach(() => {
      store = configureStore({
        reducer: rootReducer,
      });
    });

    test('should select Person Title option on change',  () => {
      render(
        <Provider store={store}>
           <Select name={helper.title.name}  />
        </Provider>
      );
      const input = screen.getByRole('option' , {  hidden: true })
      fireEvent.change(input, { target: { value: helper.title.options.text} });
      console.log(`value: ` + input.getAttribute('value')); 
      expect(screen.getByTestId(helper.title.name,{ hidden: true})).toBeInTheDocument();
      expect(screen.getByTestId(helper.title.name).value).toEqual(helper.title.options.text);
      expect(input).toHaveAttribute("value", helper.title.options.text);
    });

    test('should render correct Person Title', () => {
      render(
        <Provider store={store}>
          <Select  name={helper.title.name}/>
        </Provider>
      );
      const input = screen.getByRole('option' , {  hidden: true })
      fireEvent.change(input, { target: { value: helper.title.options.text} });
      console.log(`value: ` + input.getAttribute('value')); 
      expect(screen.getByTestId(helper.title.name).value).not.toEqual(helper.title.options.value);
      expect(input).not.toHaveAttribute("value", helper.title.options.value);
    });

    test('should select maritalStatus option on change', () => {
      render(
        <Provider store={store}>
          <Select name={helper.maritalStatus.name} />
        </Provider>
      );
      const input = screen.getByRole('option' , {  hidden: true })
      fireEvent.change(input, { target: { value: helper.maritalStatus.options.text} });
      console.log(`value: ` + input.getAttribute('value')); 
      expect(screen.getByTestId(helper.maritalStatus.name,{ hidden: true})).toBeInTheDocument();
      expect(screen.getByTestId(helper.maritalStatus.name).value).toEqual(helper.maritalStatus.options.text);
      expect(input).toHaveAttribute("value", helper.maritalStatus.options.text);
    });

    test('should render correct maritalStatus', () => {
      render(
        <Provider store={store}>
          <Select name={helper.maritalStatus.name} />
        </Provider>
      );
      const input = screen.getByRole('option' , {  hidden: true })
      fireEvent.change(input, { target: { value: helper.maritalStatus.options.text} });
      console.log(`value: ` + input.getAttribute('value')); 
      expect(screen.getByTestId(helper.maritalStatus.name).value).not.toEqual(helper.maritalStatus.options.value);
      expect(input).not.toHaveAttribute("value", helper.maritalStatus.options.value);
    });

    test('should select nationality option on change', () => {
      render(
        <Provider store={store}>
          <Select name={helper.nationality.name} />
        </Provider>
      );
      const input = screen.getByRole('option' , {  hidden: true })
      fireEvent.change(input, { target: { value: helper.nationality.options.text} });
      console.log(`value: ` + input.getAttribute('value')); 
      expect(screen.getByTestId(helper.nationality.name,{ hidden: true})).toBeInTheDocument();
      expect(screen.getByTestId(helper.nationality.name).value).toEqual(helper.nationality.options.text);
      expect(input).toHaveAttribute("value", helper.nationality.options.text);
    });

    test('should render correct nationality', () => {
      render(
        <Provider store={store}>
          <Select name={helper.nationality.name} />
        </Provider>
      );
      const input = screen.getByRole('option' , {  hidden: true })
      fireEvent.change(input, { target: { value: helper.nationality.options.text} });
      console.log(`value: ` + input.getAttribute('value')); 
      expect(screen.getByTestId(helper.nationality.name).value).not.toEqual(helper.nationality.options.value);
      expect(input).not.toHaveAttribute("value", helper.nationality.options.value);
    });
})
