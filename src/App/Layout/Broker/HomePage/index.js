import React, { Suspense, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import BrokerHomePageView from '../../../Tissues/BrokerHomePageView';
import { callConstants } from '../../../../Store/Slices/Entities/constants/index';
import { constantsList } from '../../../../Common/Constants/index';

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

  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <div className="groupInfoWrapper">    
                <BrokerHomePageView content={content} currentLanguage={currentLanguage} {...props} />
        
        </div>
      </Suspense>
    </div>
  );
};

export default HomePage;
