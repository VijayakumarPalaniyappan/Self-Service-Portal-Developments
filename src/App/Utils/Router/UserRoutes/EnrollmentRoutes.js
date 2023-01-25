import React from 'react';
import EnrollEmployee from '../../../Layout/Enrollment/EnrollEmployee';
import HomePage from '../../../Layout/Enrollment/HomePage';
import EmployeeProfile from '../../../Layout/Enrollment/EmployeeProfile';
import HomePageTemp from '../../../Layout/Enrollment/HomePageTemp';
import LifeEvent from '../../../Layout/Enrollment/LifeEvent';
import EnrollmentSummary from '../../../Layout/Enrollment/EnrollmentSummary';
import EnrollmentConfirmationStatement from '../../../Layout/Enrollment/EnrollmentConfirmationStatement';

export default [
  { path: '/enrollment/enrollEmployee', component: EnrollEmployee },
  { path: '/enrollment/home', component: HomePage },
  { path: '/enrollment/employeeProfile', component: EmployeeProfile },
  { path: '/enrollment/lifeEvent', component: LifeEvent },
  { path: '/enrollment/enrollmentSummary/', component: EnrollmentSummary },
  // { path: '/enrollment/enrollmentSummary/:id', component: EnrollmentSummary },
  // { path: '/enrollment/home', component: HomePageTemp },
  { path: '/enrollment/enrollmentContConfirmationStatement', component: EnrollmentConfirmationStatement }
];
