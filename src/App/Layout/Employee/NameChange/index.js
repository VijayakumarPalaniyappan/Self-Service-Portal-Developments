import React, { Suspense, useEffect, useState } from 'react';
import FormGenerator from '../../../Cells/Form/FormGenerator';
import { useSelector } from 'react-redux';
import SectionHeader from '../../../Molecules/SectionHeader';

const NameChange = (props) => {
  const { currentLanguage } = useSelector((storeState) => storeState.language);
  const [content, SetContent] = useState({});
  useEffect(() => {
    SetContent(() => require(`./Content/${currentLanguage}.json`));
  }, [currentLanguage]);

  const breadcrumbs = [
    { to: '', text: 'Group Information' },
    { to: '/companyprofile', text: 'Company Profile' },
  ];

  return (
    <div>
      <SectionHeader title="Name Change" breadcrumbs={breadcrumbs} current="Name Change" />
      <Suspense fallback={<div>Loading...</div>}>
        <div className="formWrapper">
          <FormGenerator content={content} {...props} currentLanguage={currentLanguage} />
        </div>
      </Suspense>
    </div>
  );
};

export default NameChange;
