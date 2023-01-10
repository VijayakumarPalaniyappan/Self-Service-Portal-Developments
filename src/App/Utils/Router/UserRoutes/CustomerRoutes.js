
import { Route } from 'react-router-dom';
import ClientAddressChange from '../../../Layout/Customer/AddressChange';
import NameChange from '../../../Layout/Customer/PersonNameChange';
import ContactInformationChange from '../../../Layout/Customer/ContactInformationChange';
import CustomerProfile from '../../../Layout/Customer/MyProfile';
import ClaimDeclaration from '../../../Layout/Customer/ClaimDeclaration/index';
import ContractEndorsement from '../../../Layout/Customer/ContractEndorsement/index';
import ClientContractDetails from '../../../Layout/Customer/ClientContractDetails';
import ClientHomePage from '../../../Layout/Customer/HomePage';
import invoicesAndPaymentsHistory from '../../../Layout/Customer/InvoicesAndPaymentsHistory';
import ViewInvoice from '../../../Layout/Customer/ViewInvoice';
import ViewPayment from '../../../Layout/Customer/ViewPayment';
import ViewDisbursement from '../../../Layout/Customer/ViewDisbursement';
import PolicyChange from '../../../Layout/Customer/PolicyChange';
import ViewCustomerBills from '../../../Layout/Customer/ViewBills';
import searchForAQuote from '../../../Layout/Customer/SearchForAQuote';
import MakePayment from '../../../Layout/Customer/MakePayment';
import PnC from '../../../Layout/Customer/PnC';
import ViewClaimDetails from '../../../Layout/Customer/ViewClaimDetails';
import AddBankAccount from '../../../Layout/Customer/AddBankAccount';
import EmployeeProfile from '../../../Layout/Customer/EmployeeProfile';
export default [
  { path: '/customer/policyDetails', component: ClientContractDetails },
  { path: '/customer/home', component: ClientHomePage },
  { path: '/customer/myprofile', component: CustomerProfile },
  { path: '/customer/addressChange', component: ClientAddressChange },
  { path: '/customer/contactInformationChange', component: ContactInformationChange },
  { path: '/customer/NameChange', component: NameChange },
  { path: '/customer/claimDeclaration', component: ClaimDeclaration },
  { path: '/customer/contractEndorsement', component: ContractEndorsement },
  { path: '/customer/viewInvoice', render: (props) => <ViewInvoice {...props} /> },
  { path: '/customer/invoicesAndPaymentsHistory', component: invoicesAndPaymentsHistory },
  { path: '/customer/viewPayment', render: (props) => <ViewPayment {...props} /> },
  { path: '/customer/viewDisbursement', render: (props) => <ViewDisbursement {...props} /> },
  { path: '/customer/policyChange', render: (props) => <PolicyChange {...props} /> },
  { path: '/customer/viewBills', render: (props) => <ViewCustomerBills {...props} /> },
  { path: '/customer/searchForAQuote', component: searchForAQuote },
  { path: '/customer/makePayment', component: MakePayment },
  { path: '/customer/PnC', render: (props) => <PnC {...props} /> },
  { path: '/customer/ViewClaimDetails', render: (props) => <ViewClaimDetails {...props} /> },
  { path: '/customer/addBankAccount', component: AddBankAccount },
  { path: '/customer/employeeProfile', component: EmployeeProfile },
];
