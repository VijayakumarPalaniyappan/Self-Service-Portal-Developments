import React, { Suspense, useEffect, useState } from 'react';
import SectionHeader from '../../../Molecules/SectionHeader';
import { useDispatch, useSelector } from 'react-redux';
import TreeCard from '../../../Cells/Card/TreeCard/index';
import { callConstants } from '../../../../Store/Slices/Entities/constants/index';
import { constantsList } from '../../../../Common/Constants/index';
import './styles.css';

const ViewClaimDetails = (props) => {
  const dispatch = useDispatch();

  const { currentLanguage } = useSelector((storeState) => {
    return storeState.language;
  });
  const [content, SetContent] = useState({});

  useEffect(() => {
    let contentInfo = require(`./Content/${currentLanguage}.json`);
    if (contentInfo) SetContent(contentInfo);
  }, [currentLanguage]);

  useEffect(() => {
    /* useEffect to get all constants through API call */
    constantsList.forEach((element) => {
      dispatch(callConstants(element));
    });
  }, []);

  return (
    <div>
      <>
        <SectionHeader
          title={
            content.layout && content.layout.sectionHeader && content.layout.sectionHeader.title
          }
          breadcrumbs={
            content.layout &&
            content.layout.sectionHeader &&
            content.layout.sectionHeader.breadcrumbs
          }
          current={
            content.layout && content.layout.sectionHeader && content.layout.sectionHeader.current
          }
          secionElements={
            (content.layout &&
              content.layout.sectionHeader &&
              content.layout.sectionHeader.elements) ||
            []
          }
          stpClick={false}
        />
        <Suspense fallback={<div>Loading...</div>}>
          <div className="groupInfoWrapper">
            <TreeCard content={content} dispalyMode={true} showTitle={true} {...props} />
          </div>
        </Suspense>
      </>
    </div>
  );
};

export default ViewClaimDetails;
