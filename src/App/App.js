import React, { useState, useEffect } from 'react';
import { Router } from './Utils/Router';
import { useDispatch, useSelector } from 'react-redux';
import { getSelectedThemeDataFromDb } from '../Store/Slices/Theme/index';
import { getAllThemeNamesFromDb } from '../Store/Slices/Theme/index';
import defaultTheme from '../Theming/Themes/defaultTheme';
import { ThemeProvider } from 'styled-components';
import './Utils/FontAwesome';
import { Styles } from './Styles';
//import './App.css';

const App = () => {
  const dispatch = useDispatch();

  //Get all the theme data from the store
  const getAllThemes = useSelector((storeState) => storeState?.theme.selectedThemeData._Result);

  //Get the client Id
  const clientId = useSelector(
    (storeState) =>
      storeState?.loggedUserEntity?.data?._Result.legalEntityIdentity.clientId.internalClientId
  );

  let [theme, setTheme] = useState({});

  //Get the current theme from the store commented for configure theme
  const selectedTheme = useSelector((storeState) => storeState.theme.currentTheme);

  //To get the theme data from middleware when selecting the theme, the selected theme is passed as argument commented for configuree theme
  useEffect(() => {
    dispatch(getSelectedThemeDataFromDb(selectedTheme));
  }, [selectedTheme]);

  //Get all themes in dropdown
  // useEffect(() => {
  //   dispatch(getAllThemeNamesFromDb(clientId));
  // }, [clientId]);

  if (getAllThemes) {
    //Code commented for getting theme data from db
    // theme = getAllThemes.theme
    // theme = getAllThemes;
    theme = getAllThemes;
  } else {
    //Default theme from json file if no connection to middleware
    theme = defaultTheme;
  }

  return (
    <div className="App">
      {
        <ThemeProvider theme={theme}>
          <Styles />
          <Router />
        </ThemeProvider>
      }
    </div>
  );
};

export default App;
