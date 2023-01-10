import React, { Suspense, useEffect, useState } from 'react';
import SectionHeader from '../../../Molecules/SectionHeader';
import { useDispatch, useSelector } from 'react-redux';
import QuoteDetailsView from '../../../Tissues/QuoteDetailsView/index';
import { callConstants } from '../../../../Store/Slices/Entities/constants/index';
import { constantsList } from '../../../../Common/Constants/index';
import './styles.css';

const ViewQuote = (props) => {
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
    window.scrollTo(0, 0);    
  }, []);

  const breadcrumbs = [];

  return (
    <div>
      <SectionHeader
        title={(content.view && content.view.title) || ''}
        breadcrumbs={breadcrumbs}
        current={(content.view && content.view.displayName) || ''}
      />
      <Suspense fallback={<div>Loading...</div>}>
        <div className="groupInfoWrapper">
          <QuoteDetailsView
            content={content}
            dispalyMode={true}
            showTitle={true}
            {...props}
          />
        </div>
      </Suspense>
    </div>
  );

};

export default ViewQuote;
