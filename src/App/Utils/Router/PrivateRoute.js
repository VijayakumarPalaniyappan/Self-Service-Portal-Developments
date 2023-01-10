import React from 'react';
import { Route, Redirect } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Header from '../../Cells/Header';
import Footer from '../../Cells/Footer';

export const PrivateRoute = ({ component: Component, render: Render = null, ...rest }) => {
  const userToken = useSelector((storeState) => storeState?.auth?.userAuth?.data?.access_token);
 
  return (
    <React.Fragment>
      <div className="pt-1" style={{minHeight:'88vh'}}>
      <Header/>
      
      <Route
        {...rest}
        render={(props) =>
          //localStorage.getItem('user')
          userToken ? (
            Render ? (
              Render(props)
            ) : (
              
                <Component {...props} />
             
            )
          ) : (
            <Redirect to={{ pathname: '/enrollment', state: { from: props.location } }} />
          )
        }
      />
      </div>
         {userToken && <Footer />}

    </React.Fragment>
    
  );
};

export default PrivateRoute;
