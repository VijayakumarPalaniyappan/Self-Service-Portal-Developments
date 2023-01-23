import React, { Suspense, useEffect, useState } from 'react';
import appConfig from '../../../../appConfig';
import http from '../../../../Common/Services/HttpService';

import FormGenerator from '../../../Cells/Form/FormGenerator';
//import { useSelector } from 'react-redux';
import SectionHeader from '../../../Molecules/SectionHeader';
import { useDispatch, useSelector } from 'react-redux';
import { callConstants } from '../../../../Store/Slices/Entities/constants/index';
import { constantsList } from '../../../../Common/Constants/index';
import { apiConstants } from '../../../../Common/Constants';
import {
  APIRequestParallel,
  APIRequestSequential,
  APIRequestSequential2,
  onLoadAPI,
} from '../../../../Store/Slices/Entities/response/index';
import { reduxConstants } from '../../../../Common/Constants/index';
import Loader from '../../../Atoms/Loader';

const RegisterConfig = (props) => {
  const { currentLanguage } = useSelector((storeState) => storeState.language);
  const [content, SetContent] = useState({});
  const [layoutData, setLayoutData] = useState({});
  const [showLoader, setShowLoader] = useState(false);
  // const [additionalInformation, SetAdditionalInformation] = useState({});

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

  /** commented by Nisreen - 09-16, breaks code  */
  // const buid = useSelector(
  //   (storeState) =>storeState?.entities?.response?.onLoadResponseList?.employments._Result[1] &&
  //     storeState?.entities?.response?.onLoadResponseList?.employments?._Result[1]?.bUID
  // );

  const loginuserName = useSelector((storeState) => storeState?.auth?.userAuth?.data?.user_name);

  const dataFromRedux = useSelector((storeState) => storeState?.auth?.loggedUserEntity?.data);

  let clientId = dataFromRedux?._Result?.clientId?.internalClientId;

  const getListOfEligibleProducts = useSelector(
    (storeState) => storeState?.entities?.response?.onLoadResponseList?.getListOfEligibleProducts
  );

  //  const dataFromRedux = useSelector((storeState) => storeState?.auth?.loggedUserEntity?.data);

  // const dataFromRedux = useSelector(
  //   (storeState) => storeState?.entities?.response?.onLoadResponseList
  // );
  // useEffect(() => {
  //   setLayoutData({ dataFromRedux: dataFromRedux });
  // }, [dataFromRedux]);

  useEffect(() => {
    setLayoutData({ ...dataFromRedux, userInformation: dataFromReduxEmploymentInformation });
  }, [dataFromRedux, dataFromReduxEmploymentInformation]);

  const userName = { loginName: loginuserName };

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

  useEffect(() => {
    const callAPI = async () => {
      // setShowLoader(true);
      if (content && content?.layout && content?.layout?.onLoadApiCall) {
        let onLoadCalls = content.layout.onLoadApiCall;

        let data = await dispatch(APIRequestParallel(onLoadCalls));
      }
    };
    try {
      callAPI();
      // setLayoutData({ data });
    } catch (error) {
      console.log('API error: ', error);
    }

    // additionalInformation = useSelector(
    //   (storeState) => storeState?.entities?.response?.onLoadResponseList?.employments
    // );
    // setShowLoader(false);
  }, [content, loggedUserEntity]);

  if (showLoader) {
    /* loader to show untill API call gets completed */
    return <Loader loading={showLoader} />;
  }

  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <div className="formWrapper">
          <FormGenerator content={content} {...props} layoutData={layoutData} />
        </div>
      </Suspense>
    </div>
  );
};

export default RegisterConfig;
