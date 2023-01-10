import React, { Suspense, useEffect, useState } from 'react';
import FormGenerator from '../../../Cells/Form/FormGenerator';
import { useSelector } from 'react-redux';
import SectionHeader from '../../../Molecules/SectionHeader';

const BrokerNameChange = (props) => {
  const { currentLanguage } = useSelector((storeState) => storeState.language);
  const [content, SetContent] = useState({});
  useEffect(() => {
    SetContent(() => require(`./Content/${currentLanguage}.json`));
  }, [currentLanguage]);

  const breadcrumbs = [
    { to: '', text: 'Broker Information' },
    { to: '/brokerprofile', text: 'Broker Profile' },
  ];

  return (
    <div>
      <SectionHeader title="Broker Name Change" breadcrumbs={breadcrumbs} current="Broker Name Change" />
      <Suspense fallback={<div>Loading...</div>}>
        <div className="formWrapper">
          <FormGenerator content={content} {...props} />
        </div>
      </Suspense>
    </div>
  );
};

export default BrokerNameChange;
