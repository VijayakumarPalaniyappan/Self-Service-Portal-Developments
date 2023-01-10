import React from 'react';
import { getByText, render, screen } from '@testing-library/react';
import { Link, MemoryRouter } from 'react-router-dom';
import { configure, shallow } from 'enzyme';
import Adapter from '@wojtekmaj/enzyme-adapter-react-17';

  configure({ adapter: new Adapter() });
  const helper = require("./test.helper.json");

  describe("Tests for rendering App Router", () => {
    test("Should render HomePage",  () => {
      render(
        <MemoryRouter >
          <Link to={helper.home.to}> 
            {helper.home.children}
          </Link>
        </MemoryRouter>
      );
      const HTMLAnchorElement= screen.getByRole("link");
      expect(HTMLAnchorElement.href).toBe(`http://localhost`+ helper.home.to);
      expect(screen.getByText(helper.home.children)).toBeInTheDocument();
      expect(screen.getByText(helper.home.children)).not.toBe(0)
      console.log(helper.home.layout)
    })

    test("Should render Employee Search page", () => {
      render(
        <MemoryRouter >
          <Link to={helper.search.to}> 
            {helper.search.children}
          </Link>
        </MemoryRouter>
      );
      const HTMLAnchorElement= screen.getByRole("link");
      expect(HTMLAnchorElement.href).toBe(`http://localhost`+ helper.search.to);
      expect(screen.getByText(helper.search.children)).toBeInTheDocument();      
      expect(screen.getByText(helper.search.children)).not.toBe(0)
      console.log(helper.search.layout)
    })
  
    test("Should render Enroll Employee page", () => {
      render(
        <MemoryRouter >
          <Link to={helper.enroll.to}> 
            {helper.enroll.children}
          </Link>
        </MemoryRouter>
      );
      const HTMLAnchorElement= screen.getByRole("link");
      expect(HTMLAnchorElement.href).toBe(`http://localhost`+ helper.enroll.to);
      expect(screen.getByText(helper.enroll.children)).toBeInTheDocument();       
      expect(screen.getByText(helper.enroll.children)).not.toBe(0)
      console.log(helper.enroll.layout)
    })

    test("Should render Employer Name Change page", () => {
      render(
        <MemoryRouter >
          <Link to={helper.nameChange.to}> 
            {helper.nameChange.children}
          </Link>
        </MemoryRouter>
      );
      const HTMLAnchorElement= screen.getByRole("link");
      expect(HTMLAnchorElement.href).toBe(`http://localhost`+ helper.nameChange.to);
      expect(screen.getByText(helper.nameChange.children)).toBeInTheDocument();     
      expect(screen.getByText(helper.nameChange.children)).not.toBe(0)
      console.log(helper.nameChange.layout)
    })

    test("Should render Employer Address Change page", () => {
      render(
        <MemoryRouter >
          <Link to={helper.addressChange.to}> 
            {helper.addressChange.children}
          </Link>
        </MemoryRouter>
      );
      const HTMLAnchorElement= screen.getByRole("link");
      expect(HTMLAnchorElement.href).toBe(`http://localhost`+ helper.addressChange.to);
      expect(screen.getByText(helper.addressChange.children)).toBeInTheDocument();  
      expect(screen.getByText(helper.addressChange.children)).not.toBe(0)
      console.log(helper.addressChange.layout)
    })

    test("Should render Employer - View Disbursement page", () => {
      render(
        <MemoryRouter >
          <Link to={helper.viewDisburs.to}> 
            {helper.viewDisburs.children}
          </Link>
        </MemoryRouter>
      );
      const HTMLAnchorElement= screen.getByRole("link");
      expect(HTMLAnchorElement.href).toBe(`http://localhost`+ helper.viewDisburs.to);
      expect(screen.getByText(helper.viewDisburs.children)).toBeInTheDocument();     
      expect(screen.getByText(helper.viewDisburs.children)).not.toBe(0)
      console.log(helper.viewDisburs.layout)
    })

    test("Should render Employer - View Invoice page", () => {
      render(
        <MemoryRouter >
          <Link to={helper.viewInvoice.to}> 
            {helper.viewInvoice.children}
          </Link>
        </MemoryRouter>
      );
      const HTMLAnchorElement= screen.getByRole("link");
      expect(HTMLAnchorElement.href).toBe(`http://localhost`+ helper.viewInvoice.to);
      expect(screen.getByText(helper.viewInvoice.children)).toBeInTheDocument();
      expect(screen.getByText(helper.viewInvoice.children)).not.toBe(0)
      console.log(helper.viewInvoice.layout)
    })

    test("Should render Employer - View Payment page", () => {
      render(
        <MemoryRouter >
          <Link to={helper.viewPayment.to}> 
            {helper.viewPayment.children}
          </Link>
        </MemoryRouter>
      );
      const HTMLAnchorElement= screen.getByRole("link");
      expect(HTMLAnchorElement.href).toBe(`http://localhost`+ helper.viewPayment.to);
      expect(screen.getByText(helper.viewPayment.children)).toBeInTheDocument();      
      expect(screen.getByText(helper.viewPayment.children)).not.toBe(0)
      console.log(helper.viewPayment.layout)
    })

    test("Should render Employer - Make a Payment page", () => {
      render(
        <MemoryRouter >
          <Link to={helper.makePayment.to}> 
            {helper.makePayment.children}
          </Link>
        </MemoryRouter>
      );
      const HTMLAnchorElement= screen.getByRole("link");
      expect(HTMLAnchorElement.href).toBe(`http://localhost`+ helper.makePayment.to);
      expect(screen.getByText(helper.makePayment.children)).toBeInTheDocument();   
      expect(screen.getByText(helper.makePayment.children)).not.toBe(0)
      console.log(helper.makePayment.layout)
    })

    test("Should render Employer - Add Bank Account page", () => {
      render(
        <MemoryRouter >
          <Link to={helper.addBankkAcc.to}> 
            {helper.addBankkAcc.children}
          </Link>
        </MemoryRouter>
      );
      const HTMLAnchorElement= screen.getByRole("link");
      expect(HTMLAnchorElement.href).toBe(`http://localhost`+ helper.addBankkAcc.to);
      expect(screen.getByText(helper.addBankkAcc.children)).toBeInTheDocument(); 
      expect(screen.getByText(helper.addBankkAcc.children)).not.toBe(0)
      console.log(helper.addBankkAcc.layout)
    })

    test("Should render Employer - Census Loading page", () => {
      render(
        <MemoryRouter >
          <Link to={helper.censusLoad.to}> 
            {helper.censusLoad.children}
          </Link>
        </MemoryRouter>
      );
      const HTMLAnchorElement= screen.getByRole("link");
      expect(HTMLAnchorElement.href).toBe(`http://localhost`+ helper.censusLoad.to);
      expect(screen.getByText(helper.censusLoad.children)).toBeInTheDocument();   
      expect(screen.getByText(helper.censusLoad.children)).not.toBe(0)
      console.log(helper.censusLoad.layout)
    })
    test("Should render Employer Login page", () => {
      render(
        <MemoryRouter >
          <Link to={helper.login.to}> 
            {helper.login.children}
          </Link>
        </MemoryRouter>
      );
      const HTMLAnchorElement= screen.getByRole("link");
      expect(HTMLAnchorElement.href).toBe(`http://localhost`+ helper.login.to);
      expect(screen.getByText(helper.login.children)).toBeInTheDocument(); 
      expect(screen.getByText(helper.login.children)).not.toBe(0)
      console.log(helper.login.layout)
    })
})