import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import NavigationBar from '../NavigationBar';
import Elementor from '../Form/Elementor';
// import './styles.css';
import { Styles } from './styles.js';
import http from '../../../Common/Services/HttpService/index';
import { updateEnvironment } from '../../../Store/Slices/Auth/userAuth/index';
import { constantsList } from '../../../Common/Constants/index';
import { callConstants } from '../../../Store/Slices/Entities/constants/index';
import appConfig from '../../../appConfig';
import Modal from '../../Molecules/Modal';
import { useHistory } from 'react-router-dom';
import { apiReceived } from '../../../Store/Slices/Auth/userAuth/index';
import { onNextAPI } from '../../../Store/Slices/Entities/response';
import dataService from '../../../Common/Services/DataService';
import { reduxConstants } from '../../../Common/Constants/index';
import { getValueFromKeyStringAcceptArray } from '../../Utils/Helper/GetValueFromKeyStringAcceptArray';

const Header = (props) => {
  const dispatch = useDispatch();
  let history = useHistory();
  const [width, setWidth] = useState(window.innerWidth);

  const { currentLanguage } = useSelector((storeState) => storeState.language);
  let loggedUserEntity =
    useSelector((store) => eval(reduxConstants.GetLoggedUserLegalEntity.uiPath)) || {};
  let [isDefaultHeaderSet, setIsDefaultHeaderSet] = useState(false);
  const content = require(`./Content/${currentLanguage}.json`);
  const elements = content.headerElements;
  elements.forEach((element) => {
    if (element && element['name'] === 'language') {
      element['defaultValue'] = appConfig.language.currentLanguage;
    }
  });
  //Setting the default value for theme
  elements.forEach((element) => {
    if (element && element['name'] === 'theme') {
      element['defaultValue'] = appConfig.theme.currentTheme;
    }
  });
  const { userAuth } = useSelector((storeState) => storeState.auth);
  let { data: constantsListInfo } = useSelector((storeState) => storeState.entities.constants);
  let mobileMenuBar = userAuth &&
                      userAuth.data &&
                      userAuth.data.access_token &&
                      userAuth.userType ==='Enrollment' && 
                      width <= 576 ? true : false;
  
  /** Display logged user name */
   userAuth &&
   userAuth.data &&
   userAuth.data.access_token &&
   userAuth.userType ==='Enrollment' &&
  Object.keys(loggedUserEntity).length > 0 &&
    elements.forEach((element) => {
      if (element && element['name'] === 'loggedUser') {
        let getFirstName = getValueFromKeyStringAcceptArray(loggedUserEntity, element['reduxObjectPath-1'], element['reduxObjectFields'][0]) ;
        let getLastName  = getValueFromKeyStringAcceptArray(loggedUserEntity, element['reduxObjectPath-1'], element['reduxObjectFields'][1]) ;
        element['value'] = getFirstName + ' ' + getLastName;
      }
  });
 
  let parentOnChange = async (e) => {
    http.setEnvironment(e.target.value);
    await dispatch(
      updateEnvironment({
        environment: e.target.value,
      })
    );
  };

  let changeHeader = async () => {
    setIsDefaultHeaderSet(true);
    await elements.forEach((element) => {
      if (element.defaultValue) {
        http.setHeaderValue(element.name, element.defaultValue);
      }
    });
    constantsList.forEach((element) => {
      dispatch(callConstants(element));
    });
  };

  const parentButtonAction = async (e, element) => {
    if (element?.config?.redirectURL) {
      dispatch(onNextAPI({ data: {}, isAPICallInProgress: true }));
      let newBankDetails = await dataService.getAPIResponse({}, content.actionCall.getlogOut);
      await dispatch(apiReceived({ data: {} })).then(() => {
        history.push(element.config.redirectURL);
      });
    }
  };

  
  useEffect(() => {
    !isDefaultHeaderSet && changeHeader();
  }, []);

  useEffect(() => {
    window.addEventListener('resize', updateWidth);
    return () => {
      window.removeEventListener('resize', updateWidth);
    };
  }, []);

  const updateWidth = () => {
    setWidth(window.innerWidth);
  };
  const logInClasses = userAuth && userAuth.data && userAuth.data.access_token ? 'afterLogin' : 'headerLogin';
  const hideDevider = content['headerdeviderConfig']['hideClassName'] || '';
  const hideTitle = content['titleConfig']['hideClassName'] || '';
  return (
    <>
      <Styles />
      <div className='header col-12 py-1'>
        <nav className={`headerContainer ${logInClasses} `}>
          {width <= 576 && 
            <div className='menuLogoWrapper'>
              {mobileMenuBar && 
                <Elementor
                  element={content['menuConfig']}
                  {...props}
                />
              }
            </div>
          } 
        
          <div className='leftContainer'>
            <div>
              <Elementor
                element={content['logoConfig']}
                {...props}
              />
            </div>
            <div className={`d-flex dividerContainer `}>
              <div className={`divider ${hideDevider}`} />
            </div>
            <div className={`titleContainer ${hideTitle}`}>
              <Elementor
                element={content['titleConfig']}
                value={determineHeader(content['titleConfig'])}
                {...props}
              />
            </div>
          </div>
          <div>
            <ul className={content['headerRightFlexRow'].className}>
              {elements.map((element) => {
                if (determineRender(element)) {
                  return (
                    <li id={element.name} key={element.name} className={element.liClassName} >
                      <Elementor
                        key={element.name}
                        element={element}
                        constantsList={constantsListInfo}
                        {...props}
                        parentOnChange={parentOnChange}
                      />
                    </li>
                  );
                }
              })}
            </ul>
          </div>
        </nav>
      </div>
      {userAuth &&userAuth.userType ==='Configurator' &&
        userAuth.data &&
        userAuth.data.access_token &&
        Object.keys(loggedUserEntity).length > 0 &&
        content && 
        content.navigationBar &&
        !content.navigationBar.hideNavigation
        
        && <NavigationBar />}
        <div>
          {content &&
            content.modals &&
            content.modals.map((modal) => {
              return (
                <Modal
                  key={modal.modalId}
                  {...props}
                  elements={modal.elements}
                  modelData={modal}
                  parentButtonAction={parentButtonAction}
                />
              );
            })}
          </div>
    </>
  );

  //determines whether or not to render an element based on what page the application is on
  function determineRender(element) {
    // if the render type is all, then it renders
    if (element.renderType === 'all') {
      return true;
    }

    // if the user has not logged in and the render type is landingPage, then it renders
    if (
      (!(userAuth && userAuth.data && userAuth.data.access_token) ||
        !Object.keys(loggedUserEntity).length > 0) &&
      element.renderType === 'landingPage'
    ) {
      return true;
    }

    // if the user has logged in and the render type is application, then it renders
    if (
      userAuth &&
      userAuth.data &&
      userAuth.data.access_token &&
      Object.keys(loggedUserEntity).length > 0 &&
      element.renderType === 'application'
    ) {
      return true;
    }

    return false;
  }

  //determines what to display as the header title
  function determineHeader(element) {
    if (
      !(userAuth && userAuth.data && userAuth.data.access_token) ||
      !Object.keys(loggedUserEntity).length > 0
    ) {
      return element.landingContent;
    }
    // TODO render employee, employee or broker title based on user credentials
    if (
      userAuth &&
      userAuth.data &&
      userAuth.data.access_token &&
      userAuth.userType &&
      Object.keys(loggedUserEntity).length > 0
    ) {
      let type = userAuth.userType;
      return element[type];
    }
  }
};

export default Header;
