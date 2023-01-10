import React, { Suspense, useEffect, useState } from 'react';
import SectionHeader from '../../../Molecules/SectionHeader';
import { useDispatch, useSelector } from 'react-redux';
import ContractInformationView from '../../../Tissues/ContractInformationView/index';
import { callConstants } from '../../../../Store/Slices/Entities/constants/index';
import { constantsList } from '../../../../Common/Constants/index';
import './styles.css';
import { apiReceived } from '../../../../Store/Slices/Auth/userAuth/index';
import { onNextAPI } from '../../../../Store/Slices/Entities/response';
import dataService from '../../../../Common/Services/DataService';

const ContractInformation = (props) => {
  const dispatch = useDispatch();

  const { currentLanguage } = useSelector((storeState) => {
    return storeState.language;
  });

  const [content, SetContent] = useState({});
  const [modelSubmitSuccess, setModelSubmitSuccess] = useState(false);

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

  const parentSubmit = async (values) => {
    if (content.layout.actionCall && content.layout.actionCall.uploadCensusInformation) {
      dispatch(onNextAPI({ data: {}, isAPICallInProgress: true }));
      let apiCall = await dataService.getAPIResponse(
        values,
        content.layout.actionCall.uploadCensusInformation
      );
      await dispatch(apiReceived({ data: {} })).then(() => {
        if (apiCall && apiCall.message != 'Request failed with status code 404') {
          setModelSubmitSuccess(true);
        } else {
          setModelSubmitSuccess(false);
        }
      });
    }
  };

  const breadcrumbs = [{ to: '', text: 'Group Information' }];

  return (
    <div>
      <>
        <SectionHeader
          title={(content.view && content.view.title) || ''}
          breadcrumbs={breadcrumbs}
          sectionHeaderButtons={
            (content.layout &&
              content.layout.sectionHeader &&
              content.layout.sectionHeader.elements) ||
            []
          }
          current={(content.view && content.view.displayName) || ''}
          setModelSubmitSuccess={setModelSubmitSuccess}
          stpClick={false}
        />
        <Suspense fallback={<div>Loading...</div>}>
          <div className="groupInfoWrapper">
            <ContractInformationView
              content={content}
              dispalyMode={true}
              showTitle={true}
              parentSubmit={parentSubmit}
              modelSubmitSuccess={modelSubmitSuccess}
              setModelSubmitSuccess={setModelSubmitSuccess}
              {...props}
            />
          </div>
        </Suspense>
      </>
    </div>
  );
};

export default ContractInformation;
