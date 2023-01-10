import React, { useEffect, useState } from 'react';
import LoginView from '../../Tissues/LoginView';
import LoginViewUser from '../../Tissues/LoginViewUser';
// import MercerLogin from '../../Tissues/MercerLogin';
import CustomLogin from '../../Tissues/CustomLogin';
import UserRegistrationView from '../../Tissues/UserRegistrationView';
import { useDispatch, useSelector } from 'react-redux';

const Login = (props) => {
  const { currentLanguage } = useSelector((storeState) => {
    return storeState.language;
  });
  const [content, SetContent] = useState({});
  const dispatch = useDispatch();

  useEffect(() => {
    /* function to expand Drawer */
    SetContent(() => require(`./Content/${currentLanguage}.json`));
  }, [currentLanguage]);
let configuration = false;
  if(props.type=='Configurator'){
    configuration=true;

  }

  return (configuration ?<LoginViewUser {...props} content={content} />: <CustomLogin {...props} content={content} />);
  //  return <LoginViewUser {...props} content={content} />;

  // return <CustomLogin {...props} content={content} />;
  //  return <LoginViewUser {...props} content={content} />;
};

export default Login;
