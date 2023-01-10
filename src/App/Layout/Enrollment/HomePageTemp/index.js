import React, { Suspense, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import SectionHeader from '../../../Molecules/SectionHeader';
import ClientContractDetailsView from '../../../Tissues/ClientContractDetailsView/index';
import EnrollmentHomePageView from '../../../Tissues/EnrollmentHomePageView';
import { callConstants } from '../../../../Store/Slices/Entities/constants/index';
import { constantsList } from '../../../../Common/Constants/index';
import FormGenerator from '../../../Cells/Form/FormGenerator';
import appConfig from '../../../../appConfig';
import http from '../../../../Common/Services/HttpService';
import {
  APIRequestParallel,
  APIRequestSequential,
  APIRequestSequential2,
  onLoadAPI,
  getElements,
} from '../../../../Store/Slices/Entities/response/index';

import { APIRequestAction } from '../../../../Store/Slices/Entities/response';
import loggedUserEntity from '../../../../Store/Slices/Auth/loggedUserEntity';
// import { Styles } from './styles'
import ColorBanner from '../../../Molecules/ColorBanner';

const HomePageTemp = (props) => {
  let buidtemp = '';
  const [content, SetContent] = useState({});
  /* useEffect to get Home PAge layout content dependent on language */
  const [layoutData, setLayoutData] = useState({});
  const [contentData, SetContentData] = useState({
    panelsData: {},
    steps: {},
    stepsList: {},
    stepKeys: [],
    formsList: {},
    loadingCheck: false,
    isStepFormSubmitted: false,
    isSearchForm: false,
  });
  const dispatch = useDispatch();
  const { currentLanguage } = useSelector((storeState) => {
    return storeState.language;
  });

  const dataEmployments = useSelector(
    (storeState) => storeState?.auth?.loggedUserEntity?.data?.personDetails?._Result
  );

  if (dataEmployments?.length > 0) {
    buidtemp = dataEmployments[dataEmployments?.length - 1]?.bUID;
  }

  const personBuid = useSelector(
    (storeState) => storeState?.auth?.loggedUserEntity?.data?.person?.bUID
  );

  const legalEntityBuid = useSelector(
    (storeState) =>
      storeState?.auth?.loggedUserEntity?.data?.personDetails?._Result[0]?.legalEntity?.identifier
        ?.bUID
    // (storeState) => storeState?.auth?.loggedUserEntity?.data?.person?.personDetails?._Result[2]
  );
  const breadcrumbs = [{ to: '', text: 'Informations' }];
  useEffect(() => {
    /* use effect to get AddEmployee layout content dependent on language*/
    SetContent(() => require(`./Content/${currentLanguage}.json`));
  }, [currentLanguage]);

  const getPanels = async () => {
    if (content.layout && content.layout.viewType) {
      /* function to get forms from node using formData */
      let panels = {};
      panels = await dispatch(getElements(
        (content.layout && content.layout.viewType && `${content.layout.viewType}`) ||
          '',
        content,
        (content.layout && content.layout.viewType && `${content.layout.viewType}`) ||
          '',
        SetContentData
      ));
      SetContentData((prevContentData) => ({
        ...prevContentData,
        panelsData: { ...panels },
      }));
    }
  };

  useEffect(() => {
    /* use effect to get forms which contains element properties */
    const callForms = async () => {
      await getPanels();
    };
    callForms();
  }, [content.layout]);

  return (
    <div>
      <>
        <SectionHeader
          title={(content.view && content.view.title) || ''}
          breadcrumbs={breadcrumbs}
          sectionElements={
            (content.layout &&
              content.layout.sectionHeader &&
              content.layout.sectionHeader.elements) ||
            []
          }
          sectionHeaderButtons={
            (content.layout &&
              content.layout.sectionHeader &&
              content.layout.sectionHeader.sectionHeaderButtons) ||
            []  
          }
          current={(content.view && content.view.displayName) || ''}
          stpClick={false}
          rightColumnClass={
            (content.layout &&
              content.layout.sectionHeader &&
              content.layout.sectionHeader.rightColumnClass) ||
            ''  
          }
          leftColumnClass={
            (content.layout &&
              content.layout.sectionHeader &&
              content.layout.sectionHeader.leftColumnClass) ||
            ''  
          }
        />
        <ColorBanner 
          contentData={contentData}
          content={content}
        />
        <Suspense fallback={<div>Loading...</div>}>
          <div className="groupInfoWrapper">
            <ClientContractDetailsView
              content={content}
              dispalyMode={true}
              showTitle={true}
              {...props}
            />
          </div>
        </Suspense>
      </>
    </div>
  );
};

export default HomePageTemp;
