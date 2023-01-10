import React, { Suspense, useEffect, useState } from 'react';
import FormGenerator from '../../../Cells/Form/FormGenerator';
//import { useSelector } from 'react-redux';
import SectionHeader from '../../../Molecules/SectionHeader';
import { useDispatch, useSelector } from 'react-redux';
import { callConstants } from '../../../../Store/Slices/Entities/constants/index';
import {constantsList} from '../../../../Common/Constants/index';

const AddEmployee = (props) => {
  const { currentLanguage } = useSelector((storeState) => storeState.language);
  const [content, SetContent] = useState({});
  const dispatch = useDispatch();
  useEffect(() => {
    /* use effect to get AddEmployee layout content dependent on language*/
    SetContent(() => require(`./Content/${currentLanguage}.json`));
  }, [currentLanguage]);

  useEffect(() => { 
    /* useEffect to get all constants through API call */
    constantsList.forEach(element => {
      dispatch(callConstants(element));
     });  
  }, []);
  const breadcrumbs = [
    { to: '', text: 'Employee' },
    { to: '/searchForAnEmployee', text: 'Search for an Employee' },
  ];

  return (
    <div>
      <SectionHeader title="Add an Employee" breadcrumbs={breadcrumbs} current="Add an Employee" />
      <Suspense fallback={<div>Loading...</div>}>
        <div className="formWrapper">
          <FormGenerator content={content} {...props} />
        </div>
      </Suspense>
    </div>
  );
};

export default AddEmployee;
