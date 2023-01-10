import React from 'react';
import { Route, Redirect, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Header from '../../Cells/Header';
import Footer from '../../Cells/Footer';

export const PrivateRouteNoLogin = ({ hideHeader, component: Component, render: Render = null, ...rest }) => {
  const userToken = useSelector((storeState) => storeState?.auth?.userAuth?.data?.access_token);
  const loader = useSelector((storeState) => storeState?.loader?.loader);
  const { pathname } = useLocation();
  return (
    <React.Fragment>
     <div className='pt-2' style={{minHeight:'88vh'}}>
     { !hideHeader && <Header/>}

     <Route
        {...rest}
        render={(props) =>
          //localStorage.getItem('user')
           (
            Render ? (
              Render(props)
            ) : (
              <Component {...props} />
            )
          ) 
        }
      />
     </div>
     { !loader ? <Footer /> : null}
    </React.Fragment>
  );
};

export default PrivateRouteNoLogin;
