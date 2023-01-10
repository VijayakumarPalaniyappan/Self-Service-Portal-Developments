import React, { Suspense, useEffect, useState } from 'react';
import FormGenerator from '../../../Cells/Form/FormGenerator';
//import { useSelector } from 'react-redux';
import SectionHeader from '../../../Molecules/SectionHeader';
import { useSelector, useDispatch } from 'react-redux';
import './styles.css';
import { APIRequestAction } from '../../../../Store/Slices/Entities/response';
import {reduxConstants} from '../../../../Common/Constants/index';

const ClientProfile = (props) => {
  const dispatch = useDispatch();
  const { currentLanguage } = useSelector((storeState) => {
    return storeState.language;
  });
  let loggedUserEntity = useSelector((store) => eval(reduxConstants.GetLoggedUserLegalEntity.apiPath)) || {};

  const [content, SetContent] = useState({});
  const [formData, SetFormData] = useState({});

  useEffect(() => {
    /* use effect to get Client Profile layout content dependent on language */
    SetContent(() => require(`./Content/${currentLanguage}.json`));
  }, [currentLanguage]);

  useEffect(() => {
    /* function to use Node mapper to form Client Profile formData */
    const getClientProfileDetails = async () => {
      if (Object.keys(loggedUserEntity).length > 0 && content && content.layout) {
        let clientProfileDetails = await dispatch(APIRequestAction({loggedUserEntity}, content.layout));
        SetFormData(clientProfileDetails)
      }
    };
    getClientProfileDetails();
  }, [loggedUserEntity, content]);

  const breadcrumbs = [{ to: '', text: 'Group Information' }];

  return (
    <div>
      <SectionHeader title="Client Profile" breadcrumbs={breadcrumbs} current="Client Profile" />
      <Suspense fallback={<div>Loading...</div>}>
        <div className="groupInfoWrapper">
          <FormGenerator
            content={content}
            formData={formData}
            dispalyMode={true}
            cardBorder="panel-card-border"
            showTitle={true}
            {...props}
            currentLanguage ={currentLanguage}
           
          />
        </div>
      </Suspense>
    </div>
  );
};

export default ClientProfile;
