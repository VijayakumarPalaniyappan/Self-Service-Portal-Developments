import React, { Suspense, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import SectionHeader from '../../../Molecules/SectionHeader';
import CardGenerator from '../../../Cells/Card/CardGenerator/index';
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
import ColorBanner from '../../../Molecules/ColorBanner';

const HomePage = (props) => {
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
    isSearchForm: false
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

  useEffect(() => {
    /* use effect to get AddEmployee layout content dependent on language*/
    SetContent(() => require(`./Content/${currentLanguage}.json`));
  }, [currentLanguage]);

  // useEffect(() => {
  //   const callAPI = async () => {
  //     // setShowLoader(true);
  //     if (content && content?.layout && content?.layout?.onLoadApiCall) {
  //       let onLoadCalls = content.layout.onLoadApiCall;

  //       let data = await dispatch(
  //         APIRequestParallel(onLoadCalls, {
  //           additionalInformation: {
  //             employeebuid: buidtemp,
  //             personBuid: personBuid,
  //             legalEntityBuid: legalEntityBuid,
  //           },
  //         })
  //       );
  //
  //     }
  //   };
  //   try {
  //     if (Object.keys(content).length > 0) {
  //
  //       callAPI();
  //     }
  //     // setLayoutData({ data });
  //   } catch (error) {
  //     console.log('API error: ', error);
  //   }

  //   // additionalInformation = useSelector(
  //   //   (storeState) => storeState?.entities?.response?.onLoadResponseList?.employments
  //   // );
  //   // setShowLoader(false);
  // }, [content]);

  const getPanels = async () => {
    if (content.layout && content.layout.viewType) {
      /* function to get forms from node using formData */
      let panels = {};
      panels = await dispatch(
        getElements(
          (content.layout && content.layout.viewType && `${content.layout.viewType}`) || '',
          content,
          (content.layout && content.layout.viewType && `${content.layout.viewType}`) || '',
          SetContentData
        )
      );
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

  const [exampleCase, setExampleCase] = useState('newOE');
  const showContent = (contentData && content && content.layout && content.layout.viewType && contentData.panelsData && contentData.panelsData[content.layout.viewType] && contentData.panelsData[content.layout.viewType].cases && contentData.panelsData[content.layout.viewType].cases[exampleCase]) || [];
  const headerContent = (contentData && content && content.layout && content.layout.viewType && contentData.panelsData && contentData.panelsData[content.layout.viewType] && contentData.panelsData[content.layout.viewType].header) || {};

  return (
    <div>
      <div>
        <select name="cases" id="cases" onChange={(event) => setExampleCase(event.target.value)}>
          <option value="newOE">New Enrollment</option>
          <option value="editNewEnrollmentDuringOE">Edit enrollment - OE closed</option>
          <option value="open-reenrollment">Open enrollment</option>
          <option value="editEnrollmentDuringOE">Edit Enrollment During OE</option>
          <option value="case5">New Hire</option>
          <option value="case6">New Hire OE Closed</option>
        </select>
      </div>
      <Suspense fallback={<div>Loading...</div>}>
        <SectionHeader
          title={(content.view && content.view.title) || ''}
          showContent={showContent}
          sectionElements={ (headerContent && headerContent.elements) || []}
          /* sectionHeaderButtons={
            (content.layout &&
              content.layout.sectionHeader &&
              content.layout.sectionHeader.sectionHeaderButtons) ||
            []
          } */
          current={(headerContent && headerContent.view && content.view.displayName) || ''}
          stpClick={false}
          rightColumnClass={(headerContent && headerContent.rightColumnClass) || ''}
          leftColumnClass={(headerContent && headerContent.leftColumnClass) || ''}
          mappingObject={(content.view && content.view.mappingObject) || {}}
          config={(content.view && content.view.config) ||{}}
        />
        <ColorBanner
          contentData={contentData}
          content={content}
          showContent={showContent}
        />
        <div className="groupInfoWrapper">
          <CardGenerator
            key={`${`index`} element`}
            contentData={contentData}
            content={content}
            showContent={showContent}
            {...props}
          />
        </div>
      </Suspense>
    </div>
  );
};

export default HomePage;
