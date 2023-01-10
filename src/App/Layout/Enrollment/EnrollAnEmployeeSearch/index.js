import React, { Suspense, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import SectionHeader from '../../../Molecules/SectionHeader';
import InnerFormGenerator from '../../../Cells/Form/InnerFormGenerator';


import FormGenerator from '../../../Cells/Form/FormGenerator';
import { Button, Table } from '../../../Atoms';
import { useHistory } from 'react-router-dom';
import formService from '../../../../Common/Services/FormService';
import {reduxConstants} from '../../../../Common/Constants/index';

const EnrollAnEmployeeSearch = (props) => {
  const { currentLanguage } = useSelector((storeState) => storeState.language);
  const [content, SetContent] = useState({});
  const [divisionOptions, SetDivisionOptions] = useState({});
  let loggedUserEntity = useSelector((store) => eval(reduxConstants.GetLoggedUserLegalEntity.uiPath)) || {};
  let history = useHistory();

  useEffect(() => {
    SetContent(() => require(`./Content/${currentLanguage}.json`));
  }, [currentLanguage]);

  const breadcrumbs = [{ to: '', text: 'Employee' }];


  return (
    <div>

      <Suspense fallback={<div>Loading...</div>}>
        <div className="searchEmployeeWrapper">
          <InnerFormGenerator  {...props} content={content} />
        </div>
      </Suspense>
    </div>
  );
};

export default EnrollAnEmployeeSearch;
