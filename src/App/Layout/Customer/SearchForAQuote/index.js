import React, { Suspense, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import SectionHeader from '../../../Molecules/SectionHeader';
import FormGenerator from '../../../Cells/Form/FormGenerator';
import './styles.css';

const SearchForAQuote = (props) => {
  const { currentLanguage } = useSelector((storeState) => storeState.language);
  const [content, SetContent] = useState({});

  useEffect(() => {
    SetContent(() => require(`./Content/${currentLanguage}.json`));
  }, [currentLanguage]);

  const breadcrumbs = [{ to: '', text: 'Quotes' }];

  return (
    <div>
      <SectionHeader
        title="Search for a Quote"
        breadcrumbs={breadcrumbs}
        current="Search for a Quote"
        secionElements = {content.layout && content.layout.sectionHeader && content.layout.sectionHeader.elements || []}
      ></SectionHeader>
      <Suspense fallback={<div>Loading...</div>}>
        <div className="searchEmployeeWrapper">
          <FormGenerator content={content} {...props} currentLanguage={currentLanguage} />
        </div>
      </Suspense>
    </div>
  );
};

export default SearchForAQuote;
