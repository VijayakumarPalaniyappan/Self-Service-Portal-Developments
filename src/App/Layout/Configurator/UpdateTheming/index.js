import React, { Suspense, useEffect, useState } from 'react';
import FormGenerator from '../../../Cells/Form/FormGenerator';
import { getThemeToUpdateFromDb } from '../../../../Store/Slices/Theme/index';
import { getThemeToUpdateFromDb1 } from '../../../../Store/Slices/Theme/index';

//import { useSelector } from 'react-redux';
import SectionHeader from '../../../Molecules/SectionHeader';
import { useSelector, useDispatch } from 'react-redux';
import './styles.css';
import { APIRequestAction } from '../../../../Store/Slices/Entities/response';
import { reduxConstants } from '../../../../Common/Constants/index';

const UpdateTheming = (props) => {
  const dispatch = useDispatch();
  const { currentLanguage } = useSelector((storeState) => {
    return storeState.language;
  });
  //Get the  theme to be updated from the store
  const themeToUpdate = useSelector((storeState) => storeState.theme.updateTheme);
  useEffect(() => {
    dispatch(getThemeToUpdateFromDb(themeToUpdate));
  }, [themeToUpdate]);

  //Get the  theme to be configure from the store
  const themeToConfigure = useSelector((storeState) => storeState.theme.configureTheme);
  useEffect(() => {
    dispatch(getThemeToUpdateFromDb1(themeToUpdate));
  }, [themeToConfigure]);

  let loggedUserEntity =
    useSelector((store) => eval(reduxConstants.GetLoggedUserLegalEntity.apiPath)) || {};
  const [content, SetContent] = useState({});
  const [formData, SetFormData] = useState({});

  useEffect(() => {
    /* use effect to get Company Profile layout content dependent on language */
    SetContent(() => require(`./Content/${currentLanguage}.json`));
  }, [currentLanguage]);

  useEffect(() => {
    /* function to use Node mapper to form Company Profile formData */
    const getThemeDetails = async () => {
      if (
        Object.keys(loggedUserEntity).length > 0 &&
        content &&
        content.layout &&
        content.layout.actionCall &&
        content.layout.actionCall.getThemeInformation
      ) {
        let themeDetails = await dispatch(
          APIRequestAction({ loggedUserEntity }, content.layout.actionCall.getThemeInformation)
        );
        themeDetails.components = themeDetails && themeDetails.Components;
        // SetFormData(themeDetails);
      }
    };
    getThemeDetails();
  }, [loggedUserEntity, content]);

  const breadcrumbs = [{ to: '', text: 'Configuration' }];

  return (
    <div>
      {/* <Styles /> */}
      <SectionHeader title="Update Theming" breadcrumbs={breadcrumbs} current="Update Theming" />
      <Suspense fallback={<div>Loading...</div>}>
        <div className="groupInfoWrapper">
          <FormGenerator
            content={content}
            formData={formData}
            dispalyMode={true}
            cardBorder="panel-card-border"
            showTitle={true}
            {...props}
            currentLanguage={currentLanguage}
          />
        </div>
      </Suspense>
    </div>
  );
};

export default UpdateTheming;
