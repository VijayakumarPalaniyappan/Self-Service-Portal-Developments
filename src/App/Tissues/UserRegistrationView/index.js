import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Banner, Checkbox, Button, Linker } from '../../Atoms';
import Panel from '../../Molecules/Panel/Panel';
import './styles.css';
import { callBearer } from '../../../Store/Slices/Auth/userAuth';
import { useDispatch } from 'react-redux';
import { useHistory } from 'react-router-dom';
import APIRequest from '../../Utils/Helper/APIHelper';
import { onLoginAPI } from '../../../Store/Slices/Entities/response/index';
import { updateEnvironment } from '../../../Store/Slices/Auth/userAuth/index';
import dataService from '../../../Common/Services/DataService';
import { APIRequestAction } from '../../../Store/Slices/Entities/response';
import { apiReceived } from '../../../Store/Slices/Auth/loggedUserEntity/index';
import Loader from '../../Atoms/Loader';
import { useSelector } from 'react-redux';
import http from '../../../Common/Services/HttpService/index';

import Elementor from '../../Cells/Form/Elementor';
const LoginView = (props) => {
  const dispatch = useDispatch();
  let history = useHistory();
  const { currentLanguage } = useSelector((storeState) => storeState.language);
  const { userAuth } = useSelector((storeState) => storeState.auth);
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    rememberMe: false,
    environment: '',
  });
  const [content, setContent] = useState({
    title: '',
    subtitle: '',
    panelTitle: '',
    banner: {},
    icon: '',
    authUrl: '',
    redirectUrl: '',
    helpLinks: [],
    inputPlaceHolder: '',
    passwordPlaceHolder: '',
    buttonLable: '',
    rememberMeLable: ''
  });
  const [showLoader, setShowLoader] = useState(false);
  const [userAuthenticated, setUserAuthenticated] = useState(false)
  const [loginError, setLoginError] = useState(false)

  useEffect(() => {
    setContent(props.content[props.type]);
  }, [props.content]);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]:
        event.target.type === 'checkbox' ? event.target.checked : event.target.value,
    });
  };

  const handleSubmit = async (event) => {
    /* function to submit login credentials and to call userEntity */

    event.preventDefault();
    setShowLoader(true);
    setLoginError(false)
    http.setUserType(props.type);
    http.setLanguage(currentLanguage);
    await dispatch(
      updateEnvironment({
        userType: props.type,
      })
    );
    await dispatch(
      callBearer({
        loginDetails: {
          login: formData.username,
          password: formData.password,
        },
        userType: props.type,
        environment: formData.environment,
      })
    );
    let authReqData = {};
    if (content.authPreUrl) {
      let authPreRequest = await dispatch(APIRequestAction(
        {},
        { apiconfig: { url: content.authPreUrl } }
      ));
    //Added below line to handle the _Result added in the reponse entry point
     authPreRequest = authPreRequest._Result
      authReqData = authPreRequest && authPreRequest ? authPreRequest[content.authReqElement] : {};
    }

    let loggedUserEntity = await dispatch(APIRequestAction(
      { authReqData },
      { apiconfig: { url: content.authUrl } }
    ));

    if (content.onLoginAPICalls) {
      await APIRequest(content.onLoginAPICalls, { loggedUserEntity }).then((data) => {
        if (data) {
          dispatch(onLoginAPI(data));
        }
      });
    }
    if (!loggedUserEntity) {
      setLoginError(true)
    }
    await dispatch(apiReceived(loggedUserEntity));
    setUserAuthenticated(true)
  };

  const { title, subtitle, panelTitle, banner = {}, icon } = content || {};

  useEffect(() => {
    if (userAuthenticated) {
      if (userAuth && userAuth.data && userAuth.data.access_token && !loginError) {
        history.push(content.redirectUrl);
      }
      setShowLoader(false)
      setLoginError(true)
      setUserAuthenticated(false)
    }
  }, [userAuthenticated]);

  if (showLoader) {
    /* loader to show untill API call gets completed */
    return <Loader loading={showLoader} />;
  }

  return (
    // <Banner desktop={banner.desktop} tablet={banner.tablet} mobile={banner.mobile}>
      <div className="container-fluid loginView pb-3">
        <div className="row p-md-5 p-0">
          <div className="offset-lg-6 col-lg-5 col-12">
            <div className="row py-3">
              <div className="text-center col-12">
                <h3 className="loginHeader">{title}</h3>
              </div>
              <div className="text-center col-12 col-xl-8 offset-xl-2">
                <p className="loginSubheader">{subtitle}</p>
              </div>
            </div>
            <div className="row px-lg-0 px-md-5 px-3">
              <Panel
                className="col-md-10 offset-md-1 col-lg-12 col-12 offset-0 offset-lg-0"
                title={panelTitle}
                img={icon}
                hasDivider={false}
              >
                <h2></h2>
                <div className="container-fluid w-100">
                  <form onSubmit={handleSubmit} className="d-flex flex-column">
                    <input
                      id="username"
                      name="username"
                      onChange={handleChange}
                      value={formData.username}
                      placeholder={(content && content.inputPlaceHolder) || ''}
                      className="w-100 my-2 p-2"
                    />
                
                    <input
                      id="password"
                      name="password"
                      onChange={handleChange}
                      value={formData.password}
                      placeholder={(content && content.passwordPlaceHolder) || ''}
                      className="w-100 my-2 p-2"
                      type="password"
                    />
                    {loginError && <div className="loginError">{content.loginError}</div>}
                    <Checkbox
                      id="rememberMe"
                      onChange={handleChange}
                      checked={formData.rememberMe}
                      label={(content && content.rememberMeLable) || ''}
                      classNameWrapper="pt-2"
                    />

                    <Button className="btn-block my-3 loginContainerButton" type="submit">
                      {(content && content.buttonLable) || ''}
                    </Button>
                  </form>
                  <div className="row d-flex flex-md-row flex-column align-items-center justify-content-md-around justify-content-center text-nowrap">
                    {content &&
                      content.helpLinks &&
                      content.helpLinks.length > 0 &&
                      content.helpLinks.map((currentLink) => {
                        return (
                          <Linker to={currentLink.to} key={currentLink.text} className="col-md-4 col-12 link">
                            {currentLink.text}
                          </Linker>
                        );
                      })}
                  </div>
                </div>
              </Panel>
            </div>
          </div>
        </div>
      </div>
    // </Banner>
  );
};
LoginView.propTypes = {
  type: PropTypes.string,
};

export default LoginView;
