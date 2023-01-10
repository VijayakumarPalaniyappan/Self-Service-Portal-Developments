import React, { Suspense, useEffect, useState } from 'react';
import InnerFormGenerator from '../../../Cells/Form/InnerFormGenerator';
//import { useSelector } from 'react-redux';
import { useSelector, useDispatch } from 'react-redux';
import './styles.css';
import { reduxConstants } from '../../../../Common/Constants/index';
import { APIRequestAction } from '../../../../Store/Slices/Entities/response';

const EnrollAnEmployee = (props) => {
  const dispatch = useDispatch();
  const { currentLanguage } = useSelector((storeState) => {
    return storeState.language;
  });

  let loggedUserEntity = useSelector((store) => eval(reduxConstants.GetLoggedUserLegalEntity.apiPath)) || {};
  const [content, SetContent] = useState({});
  const [formData, SetFormData] = useState({});

  useEffect(() => {

    SetContent(() => require(`./Content/${currentLanguage}.json`));
  }, [currentLanguage]);



  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <div className="groupInfoEmpWrapper">
          {<InnerFormGenerator  {...props} content={content} />}
        </div>
      </Suspense>
    </div>
  );
};

export default EnrollAnEmployee;
