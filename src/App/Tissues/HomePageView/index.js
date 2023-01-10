import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import './styles.css';
import CardGenerator from '../../Cells/Card/CardGenerator/index';
import ServiceHelper from '../../../App/Utils/Helper/MappingHelper';
import dataService from '../../../Common/Services/DataService';
import { APIRequestAction } from '../../../Store/Slices/Entities/response';
import { onLoadAPI } from '../../../Store/Slices/Entities/response';
import { updateCallStatus } from '../../../Store/Slices/Entities/response';
import $ from 'jquery';
import * as Yup from 'yup';
import { useFormik } from 'formik';
import { array, object } from 'yup';
import Button from '../../Atoms/Button/index';
import {
  getElements
} from '../../../Store/Slices/Entities/response/index';
import {reduxConstants} from '../../../Common/Constants/index';

// import default minimal styling or your own styling
const HomePageView = (props) => {
  const dispatch = useDispatch();
  const { userAuth = {} } = useSelector((storeState) => storeState.auth);
  // const { clientId = {} } = useSelector((storeState) => storeState?.auth?.loggedUserEntity?.data._Result?.clientId?.internalClientId);
  const serviceHelper = new ServiceHelper();
  const { content = {} } = props || {};
  const [contentData, SetContentData] = useState({
    panelsData: {},
    steps: {},
    stepsList: {},
    stepKeys: [],
    formsList: {},
    loadingCheck: false,
    isStepFormSubmitted: false,
    isSearchForm: false,
  });

  let [result, setResult] = useState({});
  let gbpForLegalEntity = useSelector((storeState) => eval(reduxConstants.GetGbpForLegalEntity.uiPath)) || {};
  let loggedUserEntity = useSelector((store) => eval(reduxConstants.GetLoggedUserLegalEntity.apiPath)) || {};
  let { onLoadResponseList } = useSelector((storeState) => storeState.entities.response);
  const [modelSubmitSuccess, setModelSubmitSuccess] = useState(false);
  const [selectOptions, setSelectOptions] = useState([]);
  const getPanles = async () => {
    if (content.layout && content.layout.viewType) {
      /* function to get forms from node using formData */
      let panels = {};
      panels = await dispatch(getElements(
        content.layout.viewType,
        content,
        (content.layout && content.layout.viewType && `${content.layout.viewType}`) || '',
        SetContentData,
        '',
        props.currentLanguage,
        (userAuth.userType || ''),
        (userAuth.environment || ''),
       
      ));
      SetContentData((prevContentData) => ({
        ...prevContentData,
        panelsData: { ...panels },
      }));
    }
  };
  useEffect(() => {
    /* use effect to get forms which contains element properties */
    let newProps = { ...result };
    if (result.Quotes && result.Quotes.quoteList) {
      newProps.Quotes = result.Quotes.quoteList;
      setResult({ ...newProps });
    }
  }, [result.Quotes]);

  useEffect(() => {
    /* use effect to get forms which contains element properties */
    const callForms = async () => {
    await getPanles();
    };
    callForms();
  }, [content.layout]);




  const validationSchema = Yup.object({
      homePage: Yup.object({
      recentDate: Yup.string(),
    }),
  });

  const setContractInformation = async (buid) => {
    if (content.layout && content.layout.actionCall && content.layout.actionCall.getContractInformation && buid) {
      let payment = await dispatch(APIRequestAction({ buid }, content.layout.actionCall.getContractInformation));
      setResult((prevResult) => {
        return {
          ...prevResult,
          ContractInformation: payment,
        };
      });
    }
  };

  const parentAction = async (buid) => {
    if (content.layout && content.layout.actionCall && content.layout.actionCall.acceptQuote && buid) {
     
      let acceptResponse = await dispatch(APIRequestAction({ buid }, content.layout.actionCall.acceptQuote));

      if (
        Array.isArray(acceptResponse.result) &&
        acceptResponse.result.length > 0 &&
        acceptResponse.result[0].$error
      ) {
        dispatch(onLoadAPI({ data: {}, isAPICallInProgress: false }));
        setModelSubmitSuccess(false);
        $('#acceptQuoteModel').modal('show');
      } else {
        setModelSubmitSuccess(true);
        $('#acceptQuoteModel').modal('show');
        let Quotes = await dispatch(APIRequestAction(loggedUserEntity, content.layout.actionCall.searchQuote));
        dispatch(onLoadAPI({ data: { "Quotes": Quotes.quoteList }, isAPICallInProgress: false }));
      }
    }
  };

  useEffect(() => {
    setResult((prevResult) => {
       return () => {
         setResult({}); // This worked for me
         return {
           ...prevResult,
           ...onLoadResponseList,
         };
       };;
      
      // return {
      //   ...prevResult,
      //   ...onLoadResponseList,
      // };
      
    });
  }, [onLoadResponseList]);

  useEffect(() => {
    if (result.searchActorContactHistory && result.searchActorContactHistory.notificationInfo) {
      setResult((prevResult) => {
        return {
          ...prevResult,
          ...prevResult?.searchActorContactHistory?.notificationInfo,
        };
      });
    }
  }, [result.searchActorContactHistory]);

  useEffect(() => {
    /* function to use Node mapper to form Company Profile formData */
    const PaymentCall = async () => {
      if (content.layout && content.layout.actionCall) {
        dispatch(updateCallStatus({ data: {}, isAPICallInProgress: true }));

        let getAllPossibleAccountsForClient = await dataService.getAPIResponse(
          { loggedUserEntity },
          content.layout.actionCall.getAllPossibleAccountsForClient
        );
        let reqBody = {};
        if (getAllPossibleAccountsForClient && getAllPossibleAccountsForClient.loanInfo) {
          reqBody = {
            values: { buid: getAllPossibleAccountsForClient.loanInfo.possibleAccountBuid },
          };
        }

        let searchAccountOperationsWithCriteria = await dataService.getAPIResponse(
          { ...reqBody },
          content.layout.actionCall.searchAccountOperationsWithCriteria
        );

        if (
          searchAccountOperationsWithCriteria &&
          searchAccountOperationsWithCriteria.disbursementCard
        ) {
          let disbursementCard = {};
          disbursementCard = {
            ...searchAccountOperationsWithCriteria.disbursementCard,
          };
          dispatch(updateCallStatus({ data: {}, isAPICallInProgress: false }));
          setResult((prevResult) => {
            return {
              ...prevResult,
              disbursementCard,
            };
          });
        }
      }
    };
    PaymentCall();
  }, [content, loggedUserEntity]);

  useEffect(() => {
    /* function to use Node mapper to form Company Profile formData */

    let newBuidList = [];
    gbpForLegalEntity.length > 0 &&
      gbpForLegalEntity.map((contractInfo) => {
        let internalPolicyIdentifier =
          (contractInfo.contract &&
            contractInfo.contract.internalPolicyIdentifier &&
            contractInfo.contract.internalPolicyIdentifier.internalPolicyId) ||
          '';
        contractInfo.contract &&
          contractInfo.contract &&
          newBuidList.push({
            value: contractInfo.contract.buid || '',
            label: `Contract Number  ${internalPolicyIdentifier}`,
            status: contractInfo.status || '',
          });
      });
    setSelectOptions(newBuidList);
    if (newBuidList.length > 0 && newBuidList[0].value)
      setContractInformation(newBuidList[0].value);
  }, [content,gbpForLegalEntity]);

  const formik = useFormik({
    //function to make the submit call based on teh form kind
    enableReinitialize: true,
    validationDisabled: true,
    initialValues: { homePage : {recentDate: 'today'} },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      console.log('values', values);
      // props.parentSubmit && props.parentSubmit(values);
      return new Promise((res) => res);
    },
  });

  const keyDate = new Date().getTime();

  return (
    <div>
      <CardGenerator
        {...props}
        key={`${`index`} element`}
        result={result}
        setResult={setResult}
        contentData={contentData}
        layout="HomePageView"
        selectOptions={selectOptions}
        setContractInformation={setContractInformation}
        parentAction={parentAction}
        modelSubmitSuccess={modelSubmitSuccess}
        formik={formik}
        formName ={`homePage`}
      />
    </div>
  );
};

export default HomePageView;
