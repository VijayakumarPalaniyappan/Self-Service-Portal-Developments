

import EmployeeAddressChange from '../../../Layout/Employee/AddressChange';
import EmployeeNameChange from '../../../Layout/Employee/NameChange';
import EmployeeHomePage from '../../../Layout/Employee/HomePage';
import EmployeeClaimDeclaration from '../../../Layout/Employee/ClaimDeclaration';
// import EmployeeProfile from '../../../Layout/Employee/EmployeeProfile';

export default [
  { path: '/employee/addressChange', component: EmployeeAddressChange },
  { path: '/employee/nameChange', component: EmployeeNameChange },
  { path: '/employee/home', component: EmployeeHomePage },
  { path: '/employee/claimDeclaration', component: EmployeeClaimDeclaration },
  // { path: '/employee/employeeProfile', component: EmployeeProfile },
];