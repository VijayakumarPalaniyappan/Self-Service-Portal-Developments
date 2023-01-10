import React, { Suspense, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import HomePageView from '../../../Tissues/HomePageView';
import { callConstants } from '../../../../Store/Slices/Entities/constants/index';
import { constantsList } from '../../../../Common/Constants/index';
import { getAllThemeNamesFromDb } from '../../../../Store/Slices/Theme/index';
import { getConfiguredThemeDataFromDb } from '../../../../Store/Slices/Theme/index';
import { getSelectedThemeDataFromDb } from '../../../../Store/Slices/Theme/index';

const HomePage = (props) => {
  /* useEffect to get Home PAge layout content dependent on language */
  const dispatch = useDispatch();
  const { currentLanguage } = useSelector((storeState) => {
    return storeState.language;
  });
  const [content, SetContent] = useState({});

  useEffect(() => {
    /* use effect to get Company Profile layout content dependent on language */
    let contentInfo = require(`./Content/${currentLanguage}.json`);
    if (contentInfo) SetContent(contentInfo);
  }, [currentLanguage]);

  useEffect(() => {
    /* useEffect to get all constants through API call */
    constantsList.forEach((element) => {
      dispatch(callConstants(element));
    });
  }, []);

  // //Get the client Id
  // const clientId = useSelector(
  //   (storeState) => storeState?.loggedUserEntity?.data?._Result?.clientId?.internalClientId
  // );

  //Get the client Id
  const clientId = useSelector(
    (storeState) => storeState?.auth?.loggedUserEntity?.data?._Result?.clientId?.internalClientId
  );
  //Get all themes in dropdown after adding new theme
  useEffect(() => {
    dispatch(getAllThemeNamesFromDb(clientId));
  }, []);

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
      <Suspense fallback={<div>Loading...</div>}>
        <div className="groupInfoWrapper">
          <HomePageView content={content} currentLanguage={currentLanguage} {...props} />
        </div>
      </Suspense>
    </div>
  );
};

export default HomePage;
