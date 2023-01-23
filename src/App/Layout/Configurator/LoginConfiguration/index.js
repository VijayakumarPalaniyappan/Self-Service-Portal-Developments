import React, { Suspense, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { constantsList, reduxConstants } from "../../../../Common/Constants";
import { callConstants } from "../../../../Store/Slices/Entities/constants";
import { APIRequestParallel } from "../../../../Store/Slices/Entities/response";
import Loader from "../../../Atoms/Loader";
import FormGenerator from "../../../Cells/Form/FormGenerator";


const LoginConfiguration = (props) => {

  const { currentLanguage } = useSelector((storeState) => storeState.language);
  const [content, SetContent] = useState({});
  const [layoutData, setLayoutData] = useState({});
  const [showLoader, setShowLoader] = useState(false);

  const dispatch = useDispatch();

  let loggedUserEntity =
    useSelector((store) => eval(reduxConstants.GetLoggedUserLegalEntity.apiPath)) || {};

  let additionalInformation =
    useSelector((store) => eval(reduxConstants.GetAdditionalValues.apiPath)) || {};

  const reduxValues = useSelector(
    (storeState) => storeState?.entities?.response?.onLoadResponseList
  );

  const dataFromReduxEmploymentInformation = useSelector(
    (storeState) => storeState?.entities?.response?.onLoadResponseList
  );

  const loginuserName = useSelector((storeState) => storeState?.auth?.userAuth?.data?.user_name);

  const dataFromRedux = useSelector((storeState) => storeState?.auth?.loggedUserEntity?.data);
  let clientId = dataFromRedux?._Result?.clientId?.internalClientId;

  const getListOfEligibleProducts = useSelector(
    (storeState) => storeState?.entities?.response?.onLoadResponseList?.getListOfEligibleProducts
  );

  useEffect(() => {
    setLayoutData({ ...dataFromRedux, loginInformation: dataFromReduxEmploymentInformation });
  }, [dataFromRedux, dataFromReduxEmploymentInformation]);

  const userName = { loginName: loginuserName };

  useEffect(() => {
    // use effect to get AddEmployee layout content dependent on language
    SetContent(() => require(`./Content/${currentLanguage}.json`));
  }, [currentLanguage]);

  useEffect(() => {
    // useEffect to get all constants through API call 
    constantsList.forEach((element) => {
      dispatch(callConstants(element));
    });
  }, []);

  useEffect(() => {
    const callAPI = async () => {
      // setShowLoader(true);
      if (content && content?.layout && content?.layout?.onLoadApiCall) {
        let onLoadCalls = content.layout.onLoadApiCall;
        const clientId = "C0000000001"
        let data = await dispatch(

          APIRequestParallel(onLoadCalls, {
            additionalInformation: {
              clientId
            },
          })
        );
      }
    };
    try {
      callAPI();
      // setLayoutData({ data });
    } catch (error) {
      console.log('API error: ', error);
    }
  }, [content, loggedUserEntity]);


  if (showLoader) {
    // loader to show untill API call gets completed 
    return <Loader loading={showLoader} />;
  }

  const breadcrumbs = [
    { to: '', text: 'Employee' },
    { to: '/searchForAnEmployee', text: 'Search for an Employee' },
  ];

  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <div className="formWrapper">
          <FormGenerator content={content} {...props} layoutData={layoutData} />
        </div>
      </Suspense>
    </div>
  );

    
}

export default LoginConfiguration