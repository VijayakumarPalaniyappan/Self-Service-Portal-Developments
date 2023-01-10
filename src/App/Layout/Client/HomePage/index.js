import React, { Suspense, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
// import './styles.css';
import { Styles } from './styles';

import ClientHomePageView from '../../../Tissues/ClientHomePageView/index';

const HomePage = (props) => {
  const { currentLanguage } = useSelector((storeState) => {
    return storeState.language;
  });

  const [content, SetContent] = useState({});

  useEffect(() => {
    /* use effect to get Company Profile layout content dependent on language */
    let contentInfo = require(`./Content/${currentLanguage}.json`);
    if (contentInfo) SetContent(contentInfo);
  }, [currentLanguage, props.layout]);

  return (
    <div>
      <Styles />
      <Suspense fallback={<div>Loading...</div>}>
        <div className="groupInfoWrapper">
          <ClientHomePageView
            content={content}
            dispalyMode={true}
            cardBorder="panel-card-border"
            showTitle={true}
            {...props}
          />
        </div>
      </Suspense>
    </div>
  );
};

export default HomePage;
