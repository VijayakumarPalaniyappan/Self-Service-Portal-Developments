import React from 'react';
import { Route } from 'react-router-dom';




import AddEmployee from '../../../Layout/Employer/AddEmployee';
import EnrollEmployee from '../../../Layout/Employer/EnrollEmployee';
import HomePage from '../../../Layout/Employer/HomePage';
import CompanyProfile from '../../../Layout/Employer/CompanyProfile';
import searchForAnEmployee from '../../../Layout/Employer/SearchForAnEmployee';
import searchForAnEnrollment from '../../../Layout/Employer/SearchForAnEnrollment';
import searchForAQuote from '../../../Layout/Employer/SearchForAQuote';
import addressChange from '../../../Layout/Employer/AddressChange';
import nameChange from '../../../Layout/Employer/NameChange';
import ViewPayment from '../../../Layout/Employer/ViewPayment';
import ViewDisbursement from '../../../Layout/Employer/ViewDisbursement';
import ViewInvoice from '../../../Layout/Employer/ViewInvoice';
import ContractInformation from '../../../Layout/Employer/ContractInformation';
import ViewQuote from '../../../Layout/Employer/ViewQuote';
import MakePayment from '../../../Layout/Employer/MakePayment';
import invoicesAndPaymentsHistory from '../../../Layout/Employer/InvoicesAndPaymentsHistory';
import EnrollAnEmployee from '../../../Layout/Employer/EnrollAnEmployee';
import EnrollAnEmployeeSearch from '../../../Layout/Employer/EnrollAnEmployeeSearch';
import CensusLoading from '../../../Layout/Employer/CensusLoading';
import AddBankAccount from '../../../Layout/Employer/AddBankAccount';

export default [
  { path: '/employer/addEmployee', component: AddEmployee },
  { path: '/employer/enrollEmployee', component: EnrollEmployee },
  { path: '/employer/home', component: HomePage },
  { path: '/employer/companyProfile', component: CompanyProfile },
  { path: '/employer/searchForAnEmployee', component: searchForAnEmployee },
  { path: '/employer/searchForAnEnrollment', component: searchForAnEnrollment },
  { path: '/employer/searchForAQuote', component: searchForAQuote },
  { path: '/employer/addressChange', component: addressChange },
  { path: '/employer/nameChange', component: nameChange },
  { path: '/employer/viewDisbursement', render: (props) => <ViewDisbursement {...props} /> },
  { path: '/employer/viewPayment', render: (props) => <ViewPayment {...props} /> },
  { path: '/employer/viewInvoice', render: (props) => <ViewInvoice {...props} /> },
  { path: '/employer/invoicesAndPaymentsHistory', component: invoicesAndPaymentsHistory },
  {
    path: '/employer/contractDetails',
    render: (props) => <ContractInformation {...props} />,
  },
  { path: '/employer/viewQuote', component: ViewQuote },
  { path: '/employer/makePayment', component: MakePayment },
  { path: '/employer/enrollAnEmployee', component: EnrollAnEmployee },
  { path: '/employer/EnrollAnEmployeeSearch', component: EnrollAnEmployeeSearch },
  { path: '/employer/censusLoading', component: CensusLoading },
  { path: '/employer/addBankAccount', component: AddBankAccount },
];