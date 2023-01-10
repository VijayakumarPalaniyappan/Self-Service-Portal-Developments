import React from 'react';
import UserInformation from '../../../Layout/UserInformation/GetUserInformation';

export default [
  {
    path: '/retrieveUserID',
    render: (props) => <UserInformation type="EmployeeRegistration" {...props} />,
  },
];
