import React, { Suspense, useEffect, useState } from 'react';
import FormGenerator from '../../../Cells/Form/FormGenerator';
//import { useSelector } from 'react-redux';
import SectionHeader from '../../../Molecules/SectionHeader';
import { useDispatch, useSelector } from 'react-redux';
import './styles.css';
import { APIRequestAction } from '../../../../Store/Slices/Entities/response';
import {reduxConstants} from '../../../../Common/Constants/index';

const MyProfile = (props) => {
  const dispatch = useDispatch();
  const { currentLanguage } = useSelector((storeState) => {
    return storeState.language;
  });
  let loggedUserEntity = useSelector((store) => eval(reduxConstants.GetLoggedUserLegalEntity.apiPath)) || {};

  const [content, SetContent] = useState({});
  const [formData, SetFormData] = useState({});

  useEffect(() => {
    /* use effect to get Company Profile layout content dependent on language */
    SetContent(() => require(`./Content/${currentLanguage}.json`));
  }, [currentLanguage]);

  useEffect(() => {
    /* function to use Node mapper to form Company Profile formData */
    const getCompanyProfileDetails = async () => {
      if (Object.keys(loggedUserEntity).length > 0 && content && content.layout && content.layout.actionCall && content.layout.actionCall.getClientProfileDetails) {
        
        let companyProfileDetails = await dispatch(APIRequestAction({loggedUserEntity}, content.layout.actionCall.getClientProfileDetails));
        SetFormData(companyProfileDetails);
      }
    };
    getCompanyProfileDetails();
  }, [loggedUserEntity, content.layout]);


  return (
    <div>
       <SectionHeader
        title={content.layout && content.layout.sectionHeader && content.layout.sectionHeader.title}
        breadcrumbs={
          content.layout && content.layout.sectionHeader && content.layout.sectionHeader.breadcrumbs
        }
        current={
          content.layout && content.layout.sectionHeader && content.layout.sectionHeader.current
        }
      />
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

export default MyProfile;
