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
import { SHOW_LOADER } from '../../../Store/Slices/Loader/index';
import { updateEnvironment } from '../../../Store/Slices/Auth/userAuth/index';
import dataService from '../../../Common/Services/DataService';
import { APIRequestAction } from '../../../Store/Slices/Entities/response';
import { apiReceived } from '../../../Store/Slices/Auth/loggedUserEntity/index';
import Loader from '../../Atoms/Loader';
import { useSelector } from 'react-redux';
import http from '../../../Common/Services/HttpService/index';

import Elementor from '../../Cells/Form/Elementor';
const Mercerlogin = (props) => {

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
    welcomeMessage: '',
    welcomeTitle: '',
    banner: {},
    icon: '',
    authUrl: '',
    redirectUrl: '',
    helpLinks: [],
    inputPlaceHolder: '',
    passwordPlaceHolder: '',
    buttonLable: '',
    rememberMeLable: '',
  });
  const [showLoader, setShowLoader] = useState(false);
  const [userAuthenticated, setUserAuthenticated] = useState(false);
  const [loginError, setLoginError] = useState(false);
  const [username, setUsername] = useState('');

  useEffect(() => {
    setContent(props.content[props.type]);
  }, [props.content]);

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]:
        event.target.type === 'checkbox' ? event.target.checked : event.target.value,
    });
    if (event.target.name == 'username') 
    setUsername(event.target.value);
  };

  const handleSubmit = async (event) => {
    /* function to submit login credentials and to call userEntity */

    event.preventDefault();
    setShowLoader(true);
    dispatch(SHOW_LOADER(true));
    setLoginError(false);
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
    const userName = { [content.userKey]: username };

    if (content.authPreUrl) {

      /** Second API call - getUserBUID */
      let authPreRequest =  dispatch(
        APIRequestAction({userName}, { [content.authPreApiconfig]: { [content.authPreKey]: content.authPreUrl } })
      );
      if (!authPreRequest) {
        setLoginError(true);
      }
      authPreRequest.then( async (result) => {
        let data = {};
        result = result._Result;
        Object.assign(data, { person: result });
        /** store reponse object in store */
        await dispatch(apiReceived(data));
        authReqData = result && result ? { [content.authKey]: result[content.authReqElement]} : {};
        
        /** Third API call - getUserDetaile */
        let loggedUserEntity = await dispatch(
          APIRequestAction({ authReqData }, {  [content.authPreApiconfig]: { [content.authPreKey]: content.authUrl }})
        );
        Object.assign(data, { personDetails: loggedUserEntity });
        if (content.onLoginAPICalls) {
          await APIRequest(content.onLoginAPICalls, { loggedUserEntity }).then((data) => {
            if (data) {
              dispatch(onLoginAPI(data));
            }
          });
        }
        if (!loggedUserEntity) {
          setLoginError(true);
        }
        /** store reponse object in store */
        // await dispatch(apiReceived(loggedUserEntity));
        await dispatch(apiReceived(data));
        setUserAuthenticated(true);
      })
    } 
  };

  const {
    title,
    subtitle,
    panelTitle,
    welcomeMessage,
    welcomeTitle,
    banner = {},
    icon,
  } = content || {};

  useEffect(() => {
    if (userAuthenticated) {
      if (userAuth && userAuth.data && userAuth.data.access_token && !loginError) {
        history.push(content.redirectUrl);
      }
      setShowLoader(false);
      setLoginError(true);
      setUserAuthenticated(false);
    }
  }, [userAuthenticated]);

  if (showLoader) {
    /* loader to show untill API call gets completed */
    return <Loader loading={showLoader} />;
  }

  const isDisabled = !(!!formData['username'] && !!formData['password']); 
  return (
    // <Banner desktop={banner.desktop} tablet={banner.tablet}>
    <div className="container-fluid">
      <div className="row">
        <div className="col-lg-8 col-xl-7 d-none d-md-block">
          {/* <div class="col-lg-7 col-xlg-7 col-md-7"> */}{' '}
          <img
            src={require(`../../../Assets/Images/login_image.png`).default}
            alt=""
            className="img-responsive"
            width="100%"
            id="client-logo"
          />
          <div className="row overlay-content px-3 mx-5 py-4">
            <div className="col-12">
              <div className="bannerTitle">{welcomeTitle}</div>
            </div>
            <div className="col-12 py-3">
              <p className="bannerBody">{welcomeMessage}</p>
            </div>
          </div>
      
          {/* <Panel
            className="panel d-flex flex-column align-items-center justify-content-between rounded px-3 py-4 "
            title={welcomeTitle}
            body={welcomeMessage}
            // img={icon}
            // hasDivider={false}
          ></Panel> */}
        </div>
 

        {/* </div> */}
        {/* <div class="col-lg-1 col-xlg-1 col-md-1"></div> */}
        <div className="col-lg-4">
          {' '}
          <form
            onSubmit={handleSubmit}
            className="offset-xl-2  offset-md-2 offset-lg-0 col-md-8 col-lg-11 d-flex flex-column"
          >
            <div className="row">
              <div className="col-12 py-3">
                <div className="row text-center">
                  <div className="col-12">
                    <img
                      src={require(`../../../Assets/Images/logo_acme.svg`).default}
                      alt=""
                      className="img-responsive pt-3"
                      width="60%"
                      height="70%"
                      id="client-logo"
                    />
                  </div>
                  <div className="col-12">
                    <h3 className="loginHeader">{title}</h3>
                  </div>
                </div>
              </div>
            </div>
            <div className="row">
              {' '}
              <div className="col-12">
                <p className="loginMediumHeader">{subtitle}</p>
              </div>
             
              <div className="col-12">
                User ID
                <input
                  id="username"
                  name="username"
                  onChange={handleChange}
                  value={formData.username}
                  placeholder={(content && content.inputPlaceHolder) || ''}
                  className="w-100 my-3 p-3"
                />
              </div>
              <div className="col-12">
                Password
                <input
                  id="password"
                  name="password"
                  onChange={handleChange}
                  value={formData.password}
                  placeholder={(content && content.passwordPlaceHolder) || ''}
                  className="w-100 my-2 p-3"
                  type="password"
                />
              </div>
              {loginError && <div className="loginError col-12">{content.loginError}</div>}
            </div>
            <div className="row py-2">
              {content &&
                content.helpLinks &&
                content.helpLinks.length > 0 &&
                content.helpLinks.map((currentLink) => {
                  return (
                    <Linker
                      to={currentLink.to}
                      key={currentLink.text}
                      className={currentLink.className}
                    >
                      {currentLink.text}
                    </Linker>
                  );
                })}
            </div>
            <Button className="btn-block my-3 loginContainerButton" type="submit" disabled={isDisabled}>
              {(content && content.buttonLable) || ''}
            </Button>
            <div className="row">
              {/* <div className="col-lg-8 px-lg-1 px-xl-0 col-8 col-md-8 col-sm-8 py-3"></div> */}
              <div className="col-lg-8 px-lg-1 px-xl-3 col-8 col-md-8 col-sm-8 py-3">
                <div>{content?.additionalInfoFirst}</div>
                <div>{content?.additionalInfoSecond}</div>
              </div>
              <div className="col-lg-4 col-4 col-md-4 col-sm-3 py-3">
                <Button
                  className="w-100"
                  outline
                  type="submit"
                  data-target={'#' + '/userRegistration'}
                  data-toggle={'/userRegistration'}
                  onClick={() => {
                    history.push('/userRegistration');
                  }}
                >
                  Register
                </Button>
              </div>
            </div>
          </form>
          <div>
            {/* <Linker className="btn btn-primary" to="/userRegistration">
                      {(content && content.buttonLabel) || ''}
                    </Linker> */}
          </div>
        </div>
        {/* <div class="col-lg-1 col-xlg-1 col-md-1"></div> */}
      </div>
    </div>
    // </Banner>
  );
};
Mercerlogin.propTypes = {
  type: PropTypes.string,
};

export default Mercerlogin;
