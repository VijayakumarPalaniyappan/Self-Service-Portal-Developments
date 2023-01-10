import React, { Suspense, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import SectionHeader from '../../../Molecules/SectionHeader';
import FormGenerator from '../../../Cells/Form/FormGenerator';

const InvoicesAndPaymentsHistory = (props) => {
  const { currentLanguage } = useSelector((storeState) => storeState.language);
  const [content, SetContent] = useState({});

  useEffect(() => {
    SetContent(() => require(`./Content/${currentLanguage}.json`));
  }, [currentLanguage]);

  const breadcrumbs = [{ to: '', text: 'Invoices & Payments' }];

  return (
    <div>
      <SectionHeader
        title="Invoices and Payments History"
        breadcrumbs={breadcrumbs}
        current="Invoices and Payments History"
        secionElements = {content.layout && content.layout.sectionHeader && content.layout.sectionHeader.elements || []}
      ></SectionHeader>
      <Suspense fallback={<div>Loading...</div>}>
        <div className="searchEmployeeWrapper">
          <FormGenerator content={content} {...props} />
        </div>
      </Suspense>
    </div>
  );
};

export default InvoicesAndPaymentsHistory;
