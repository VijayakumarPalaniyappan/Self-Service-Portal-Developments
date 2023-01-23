import React from 'react';
import { Route } from 'react-router-dom';

import HomePage from '../../../Layout/Configurator/HomePage';
import Theming from '../../../Layout/Configurator/Theming';
import UpdateTheming from '../../../Layout/Configurator/UpdateTheming';
import PortalConfiguration from '../../../Layout/Configurator/PortalConfiguration';
import EmployeeProfileConfig from '../../../Layout/Configurator/EmployeeProfileConfig';
import DependentConfig from '../../../Layout/Configurator/DependentConfig';
import LoginConfiguration from "../../../Layout/Configurator/LoginConfiguration"

import RegisterConfig from '../../../Layout/Configurator/RegisterConfig';
import WelcomeConfig from '../../../Layout/Configurator/WelcomeConfig';
export default [
  { path: '/configurator/home', component: HomePage },
  { path: '/configurator/theming', component: Theming },
  { path: '/configurator/updateTheming', component: UpdateTheming },
  { path: '/configurator/portalConfiguration', component: PortalConfiguration },
  { path: '/configurator/employeeProfileConfig', component: EmployeeProfileConfig },
  { path: '/configurator/dependentConfig', component: DependentConfig },
  { path: '/configurator/registerConfig', component: RegisterConfig },
  { path: '/configurator/loginConfig', component: LoginConfiguration },
  { path: '/configurator/welcomeConfig', component: WelcomeConfig },
];
