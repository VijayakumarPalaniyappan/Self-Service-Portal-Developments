import React from 'react';
import Login from '../../../Layout/Login/Login';
import LoginViewUser from '../../../Tissues/LoginViewUser';
export default [
  { path: '/client', render: (props) => <Login type="Client" {...props} /> },
  { path: '/employer', render: (props) => <Login type="Employer" {...props} /> },
  { path: '/employee', render: (props) => <Login type="Employee" {...props} /> },
  { path: '/broker', render: (props) => <Login type="Broker" {...props} /> },
  { path: '/customer', render: (props) => <Login type="Customer" {...props} /> },
  { path: '/enrollment', render: (props) => <Login type="Enrollment" {...props} /> },
  { path: '/configurator', render: (props) => <Login type="Configurator" {...props} /> },
  {
    path: '/employeeRegistration',
    render: (props) => <Login type="EmployeeRegistration" {...props} />,
  },
  {
    path: '/loginViewUser',
    render: (props) => <Login type="Enrollment" {...props} />,
  },
];
