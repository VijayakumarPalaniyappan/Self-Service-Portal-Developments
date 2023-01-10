import React from 'react';
import { Route } from 'react-router-dom';

import BrokerNameChange from '../../../Layout/Broker/BrokerNameChange';
import HomePage from '../../../Layout/Broker/HomePage';
export default [
    { path:"/broker/nameChange", component: BrokerNameChange  },
    { path: "/broker/home", component: HomePage }
]


