import React, { Suspense, useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
// import './styles.css';
import { Styles } from './styles';
import CustomerHomePageView from '../../../Tissues/CustomerHomePageView/index';
import { getConfiguredThemeDataFromDb } from '../../../../Store/Slices/Theme/index';
import { getSelectedThemeDataFromDb } from '../../../../Store/Slices/Theme/index';

const HomePage = (props) => {
  const dispatch = useDispatch();
  const { currentLanguage } = useSelector((storeState) => {
    return storeState.language;
  });

  const [content, SetContent] = useState({});
  //Get the client Id
  const clientId = useSelector(
    (storeState) => storeState?.auth?.loggedUserEntity?.data?._Result?.clientId?.internalClientId
  );

  useEffect(() => {
    /* use effect to get Company Profile layout content dependent on language */
    let contentInfo = require(`./Content/${currentLanguage}.json`);
    if (contentInfo) SetContent(contentInfo);
  }, [currentLanguage, props.layout]);

  //To get the theme data from middleware when selecting the theme, the selected theme is passed as argument
  useEffect(() => {
    dispatch(getConfiguredThemeDataFromDb(clientId));
  }, [clientId]);

  //Get the current theme form the store
  // const selectedTheme = useSelector((storeState) => storeState.theme.currentTheme['0'].selectedTheme);
  const selectedTheme = useSelector((storeState) => storeState.theme.configuredTheme._Result);


  //To get the theme data from middleware when selecting the theme, the selected theme is passed as argument
  useEffect(() => {
    dispatch(getSelectedThemeDataFromDb(selectedTheme));
  }, [selectedTheme]);

  return (
    <div>
      <Styles />
      <Suspense fallback={<div>Loading...</div>}>
        <div className="groupInfoWrapper">
          <CustomerHomePageView
            content={content}
            dispalyMode={true}
            cardBorder="panel-card-border"
            showTitle={true}
            {...props}
          />
        </div>
      </Suspense>
    </div>
  );
};

export default HomePage;
