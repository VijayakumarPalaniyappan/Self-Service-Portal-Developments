import React from 'react';
import { BrowserRouter, Redirect, Route, Switch } from 'react-router-dom';

import NotFound from '../../Cells/NotFound/NotFound';
import LandingPage from '../../Layout/LandingPage/LandingPage';
import ExampleForm from '../../Layout/ExampleForm/ExampleForm';
import Header from '../../Cells/Header';
import Footer from '../../Cells/Footer';
import PrivateRoute from './PrivateRoute';
import PrivateRouteNoLogin from './PrivateRouteNoLogin';
import {
  EmployeeRoutes,
  EmployerRoutes,
  ClientRoutes,
  BrokerRoutes,
  LoginRoutes,
  CustomerRoutes,
  EnrollmentRoutes,
  ConfiguratorRoutes,
  EmployeeRegistrationRoutes,
  UserRegistrationRoutes,
  FooterRoutes,
  UserInformationRoutes,
  UserPasswordRoutes
} from './UserRoutes/index';
import PrivateRouteStaticPages from './PrivateRouteStaticPages';
import MultiFactorAuthenticationRoutes from './UserRoutes/MultiFactorAuthenticationRoutes';
import EnrollmentSummary from '../../Layout/Enrollment/EnrollmentSummary';

export const Router = () => (
  <BrowserRouter basename={process.env.PUBLIC_URL}>

    {/* <Header /> */}
    <div className="main-wrapper">
      <Switch>
        <Route exact path="/" component={LandingPage} />
        <Route exact path="/EnrollmentSummary" component={EnrollmentSummary} />

        {/* <Route exact path="/*" component={LandingPage} /> */}
        <Route exact path="/test" component={ExampleForm} />
        {EmployeeRoutes.map((entry, index) => {
          return <PrivateRoute key={index} exact {...entry} />;
        })}
        {EmployerRoutes.map((entry, index) => {
          return <PrivateRoute key={index} exact {...entry} />;
        })}
        {ClientRoutes.map((entry, index) => {
          return <PrivateRoute key={index} exact {...entry} />;
        })}
        {CustomerRoutes.map((entry, index) => {
          return <PrivateRoute key={index} exact {...entry} />;
        })}
        {BrokerRoutes.map((entry, index) => {
          return <PrivateRoute key={index} exact {...entry} />;
        })}
        {EnrollmentRoutes.map((entry, index) => {
          return <PrivateRoute key={index} exact {...entry} />;
        })}
        {ConfiguratorRoutes.map((entry, index) => {
          return <PrivateRoute key={index} exact {...entry} />;
        })}
        {EmployeeRegistrationRoutes.map((entry, index) => {
          return <PrivateRoute key={index} exact {...entry} />;
        })}
        {LoginRoutes.map((entry, index) => {
          return <PrivateRouteNoLogin hideHeader={true} key={index} exact {...entry} />;
        })}
        {UserRegistrationRoutes.map((entry, index) => {
          return <PrivateRouteNoLogin hideHeader={false} key={index} exact {...entry} />;
        })}
        {MultiFactorAuthenticationRoutes.map((entry, index) => {
          return <PrivateRouteNoLogin hideHeader={false} key={index} exact {...entry} />;
        })}
        {FooterRoutes.map((entry, index) => {
          return <PrivateRouteStaticPages key={index} exact {...entry} />;
        })}
        {UserInformationRoutes.map((entry, index) => {
          return <PrivateRouteNoLogin hideHeader={false} key={index} exact {...entry} />;
        })}
        {UserPasswordRoutes.map((entry, index) => {
          return <PrivateRouteNoLogin hideHeader={false} key={index} exact {...entry} />;
        })}
        {/* <Route path="*" component={LandingPage} /> */}
        <Route path="*">
          <Redirect to="/" />
        </Route>
      </Switch>
    </div>
    {/* <Footer /> */}
  </BrowserRouter>
);
