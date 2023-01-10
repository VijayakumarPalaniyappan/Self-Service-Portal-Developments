import React, { Suspense, useEffect, useState } from 'react';
import FormGenerator from '../../../Cells/Form/FormGenerator';
//import { useSelector } from 'react-redux';
import SectionHeader from '../../../Molecules/SectionHeader';
import { useDispatch, useSelector } from 'react-redux';
import { callConstants } from '../../../../Store/Slices/Entities/constants/index';
import { constantsList } from '../../../../Common/Constants/index';
import { APIRequestParallel } from '../../../../Store/Slices/Entities/response/index';
import { reduxConstants } from '../../../../Common/Constants/index';

const EmployeeProfile = (props) => {
  const { currentLanguage } = useSelector((storeState) => storeState.language);
  const [content, SetContent] = useState({});

  const dispatch = useDispatch();

  let loggedUserEntity =
    useSelector((store) => eval(reduxConstants.GetLoggedUserLegalEntity.apiPath)) || {};
 
  useEffect(() => {
    /* use effect to get AddEmployee layout content dependent on language*/
    SetContent(() => require(`./Content/${currentLanguage}.json`));
  }, [currentLanguage]);

  useEffect(() => {
    /* useEffect to get all constants through API call */
    constantsList.forEach((element) => {
      dispatch(callConstants(element));
    });
  }, []);

  // useEffect(() => {
  //   /* use effect to get Company Profile layout content dependent on language */
  //   let contentInfo = require(`./Content/${currentLanguage}.json`);
  //   if (contentInfo) SetContent(contentInfo);
  // }, [currentLanguage, props.layout]);
  //  let [result, setResult] = useState({});
  //  useEffect(() => {
  //    /* use effect to get forms which contains element properties */
  //    setResult(props.result);
  //  }, [props.result]);

  useEffect(() => {
    const callAPI = async () => {
      if (content && content?.layout && content?.layout?.onLoadApiCall) {
        let onLoadCalls = content.layout.onLoadApiCall;

        let data = await dispatch(
          APIRequestParallel(onLoadCalls, { loggedUserEntity })
        );

        if (data) {
          let directObject = {};
          onLoadCalls.forEach((apiCalls) => {
            let { objectName } = apiCalls.apiconfig || {};
            let curObj = { [objectName]: data[objectName] };
            directObject = { ...directObject, ...curObj };
            //  props.setResult(directObject);
          });
        }
      }
    };
    callAPI();
  }, [content, loggedUserEntity]);

  const breadcrumbs = [
    { to: '', text: 'Employee' },
    { to: '/searchForAnEmployee', text: 'Search for an Employee' },
  ];
  /*removed breadcrumbs and current props */

  return (
    <div>
      <SectionHeader title="Employee Profile" style={content.style} />
      <Suspense fallback={<div>Loading...</div>}>
        <div className="formWrapper">
          <FormGenerator content={content} {...props} />
        </div>
      </Suspense>
    </div>
  );
};

export default EmployeeProfile;
