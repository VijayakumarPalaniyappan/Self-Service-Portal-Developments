import React, { Suspense, useEffect, useState } from 'react';
import FormGenerator from '../../../Cells/Form/FormGenerator';
import { useSelector } from 'react-redux';
import SectionHeader from '../../../Molecules/SectionHeader';

const AddressChange = (props) => {
  const { currentLanguage } = useSelector((storeState) => storeState.language);
  const [content, SetContent] = useState({});
  useEffect(() => {
  /* use effect to get Address change layout content dependent on language*/
    SetContent(() => require(`./Content/${currentLanguage}.json`));
  }, [currentLanguage]);

  const breadcrumbs = [
    { to: '', text: 'Group Information' },
    { to: '/companyprofile', text: 'Company Profile' },
  ];

  return (
    <div>
      <SectionHeader title="Address Change" breadcrumbs={breadcrumbs} current="Address Change" />
      <Suspense fallback={<div>Loading...</div>}>
        <div className="formWrapper">
          <FormGenerator content={content} {...props} />
        </div>
      </Suspense>
    </div>
  );
};

export default AddressChange;
