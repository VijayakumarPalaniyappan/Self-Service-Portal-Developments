import React from 'react';
import UserPassword from '../../../Layout/UserPassword/GetPassword';

export default [
  {
    path: '/retrievePassword',
    render: (props) => <UserPassword type="EmployeeRegistration" {...props} />,
  },
];

