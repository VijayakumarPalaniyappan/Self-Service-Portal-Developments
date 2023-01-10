import React, { Suspense, useEffect, useState } from 'react';
import FormGenerator from '../../../Cells/Form/FormGenerator';
import { useSelector } from 'react-redux';
import SectionHeader from '../../../Molecules/SectionHeader';

const ContactInformationChange = (props) => {
  const { currentLanguage } = useSelector((storeState) => storeState.language);
  const [content, SetContent] = useState({});
  useEffect(() => {
    /* use effect to get Address change layout content dependent on language*/
    SetContent(() => require(`./Content/${currentLanguage}.json`));
  }, [currentLanguage]);

  return (
    <div>
 
      <SectionHeader
        title={content.layout && content.layout.sectionHeader && content.layout.sectionHeader.title}
        breadcrumbs={
          content.layout && content.layout.sectionHeader && content.layout.sectionHeader.breadcrumbs
        }
        current={
          content.layout && content.layout.sectionHeader && content.layout.sectionHeader.current
        }
      />
      <Suspense fallback={<div>Loading...</div>}>
        <div className="formWrapper">
          <FormGenerator content={content} {...props} />
        </div>
      </Suspense>
    </div>
  );
};

export default ContactInformationChange;
