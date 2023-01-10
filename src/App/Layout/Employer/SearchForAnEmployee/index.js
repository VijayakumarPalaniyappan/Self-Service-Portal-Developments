import React, { Suspense, useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import SectionHeader from '../../../Molecules/SectionHeader';
import FormGenerator from '../../../Cells/Form/FormGenerator';

const SearchForAnEmployee = (props) => {
  const { currentLanguage } = useSelector((storeState) => storeState.language);
  const [content, SetContent] = useState({});
  const [divisionOptions] = useState({});

  //const { data: loggedUserEntity } = useSelector((storeState) => storeState.auth.loggedUserEntity);
  //let history = useHistory();

  useEffect(() => {
    SetContent(() => require(`./Content/${currentLanguage}.json`));
  }, [currentLanguage]);

  const breadcrumbs = [{ to: '', text: 'Employee' }];
  /*
  let sectionConfig;
  if (content.layout && content.layout.sectionHeader && content.layout.sectionHeader.elements || []) {
    sectionConfig = content.layout && content.layout.sectionHeader && content.layout.sectionHeader.elements || [].map((config) => {
      return (
        <Button
          className=""
          rounded
          type="submit"
          onClick={() => {
            history.push(config.url);
          }}
        >
          {config.label}
        </Button>
      );
    });
  }
  */

  return (
    <div>
      <SectionHeader
        title="Search for an Employee"
        breadcrumbs={breadcrumbs}
        current="Search for an Employee"
        secionElements = {content.layout && content.layout.sectionHeader && content.layout.sectionHeader.elements || []}
      ></SectionHeader>
      <Suspense fallback={<div>Loading...</div>}>
        <div className="searchEmployeeWrapper">
          <FormGenerator content={content} divisionOptions={divisionOptions} {...props} />
        </div>
      </Suspense>
    </div>
  );
};

export default SearchForAnEmployee;
