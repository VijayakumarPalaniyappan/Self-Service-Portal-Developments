import React, { Suspense, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import SectionHeader from '../../../Molecules/SectionHeader';
import _ from 'lodash';
import { Image, Linker, Icon } from '../../../Atoms';
import Modal from '../../../Molecules/Modal';
import $ from 'jquery';
import CustomerMakePayment from '../../../Tissues/CustomerMakePayment/index';
const MakePayment = (props) => {
  const { currentLanguage } = useSelector((storeState) => {
    return storeState.language;
  });
  const [content, SetContent] = useState({});
  useEffect(() => {
    /* use effect to get Company Profile layout content dependent on language */
    let contentInfo = require(`./Content/${currentLanguage}.json`);
    if (contentInfo) SetContent(contentInfo);
  }, [currentLanguage]);


  return (
    <div>
      <SectionHeader
        title={ content.layout && content.layout.sectionHeader&&content.layout.sectionHeader.title}
        breadcrumbs={ content.layout && content.layout.sectionHeader&&content.layout.sectionHeader.breadcrumbs}
        current={ content.layout && content.layout.sectionHeader&&content.layout.sectionHeader.current}
      />
      <Suspense fallback={<div>Loading...</div>}>
        <div className="formWrapper">
          <CustomerMakePayment
            {...props}
            content={content}     
          />
        </div>
      </Suspense>
    </div>
  );
};

export default MakePayment;
