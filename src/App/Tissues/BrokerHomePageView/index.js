import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import './styles.css';
import CardGenerator from '../../Cells/Card/CardGenerator/index';
import ServiceHelper from '../../Utils/Helper/MappingHelper';
import dataService from '../../../Common/Services/DataService';
import { onLoadAPI } from '../../../Store/Slices/Entities/response';
import { updateCallStatus } from '../../../Store/Slices/Entities/response';
import $ from 'jquery';
import * as Yup from 'yup';
import { useFormik } from 'formik';
import { array, object } from 'yup';
import Button from '../../Atoms/Button/index';
import {reduxConstants} from '../../../Common/Constants/index';

// import default minimal styling or your own styling
const BrokerHomePageView = (props) => {
  const dispatch = useDispatch();
  const { userAuth = {} } = useSelector((storeState) => storeState.auth);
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
  let { onLogin } = useSelector((storeState) => storeState.entities.response);
  let loggedUserEntity = useSelector((store) => eval(reduxConstants.GetLoggedUserLegalEntity.apiPath)) || {};
  let { onLoadResponseList } = useSelector((storeState) => storeState.entities.response);
  const [modelSubmitSuccess, setModelSubmitSuccess] = useState(false);
  const [selectOptions, setSelectOptions] = useState([]);
  const getPanles = async () => {
    if (content.layout && content.layout.viewType) {
      /* function to get forms from node using formData */
      let panels = {};
      panels = await dataService.getElements(
        content.layout.viewType,
        content,
        (content.layout && content.layout.viewType && `${content.layout.viewType}`) || '',
        SetContentData,
        '',
        props.currentLanguage,
        userAuth.userType || '',
        userAuth.environment || ''
      );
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
    if (
      content.layout &&
      content.layout.actionCall &&
      content.layout.actionCall.getContractInformation &&
      buid
    ) {
      let payment = await dataService.getAPIResponse(
        { buid },
        content.layout.actionCall.getContractInformation
      );
      setResult((prevResult) => {
        return {
          ...prevResult,
          ContractInformation: payment,
        };
      });
    }
  };

  const parentAction = async (buid) => {
    if (
      content.layout &&
      content.layout.actionCall &&
      content.layout.actionCall.acceptQuote &&
      buid
    ) {
      dispatch(onLoadAPI({ data: {}, isAPICallInProgress: true }));
      let acceptResponse = await dataService.getAPIResponse(
        { buid },
        content.layout.actionCall.acceptQuote
      );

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
        let Quotes = await dataService.getAPIResponse(
          loggedUserEntity,
          content.layout.actionCall.searchQuote
        );
        dispatch(onLoadAPI({ data: { Quotes: Quotes.quoteList }, isAPICallInProgress: false }));
      }
    }
  };


  let parentSelectAction = (e) => {
    let selectedValue = e.target.value;
    let dateVar = new Date();
    let fromDate = '';
    let toDate = '';
    if (selectedValue === 'today') {
      fromDate = dateVar.toLocaleDateString();
      toDate = dateVar.toLocaleDateString();
    } else if (selectedValue === 'yesterday') {
      let yesterday = new Date();
      yesterday.setDate(dateVar.getDate() - 1);
      fromDate = yesterday.toLocaleDateString();
      toDate = yesterday.toLocaleDateString();
    }



  };
  useEffect(() => {
    setResult((prevResult) => {
      return {
        ...prevResult,
        ...onLoadResponseList,
      };
    });
  }, [onLoadResponseList]);

  useEffect(() => {
    if (result.searchActorContactHistory && result.searchActorContactHistory.notifications) {
      setResult((prevResult) => {
        return {
          ...prevResult,
          ...prevResult.searchActorContactHistory,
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
    let { gbpForLegalEntity = [] } = onLogin || {};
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
  }, [content, onLogin]);

  const formik = useFormik({
    //function to make the submit call based on teh form kind
    enableReinitialize: true,
    validationDisabled: true,
    initialValues: { homePage: { recentDate: 'today' } },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      // console.log('values', values);
      // props.parentSubmit && props.parentSubmit(values);
      return new Promise((res) => res);
    },
  });

  let dummyResult = {
    ContractInformation  : {"participationChart" : 
    {}
  }
  }

  return (
    <div>
      <CardGenerator
        {...props}
        key={`${`index`} element`}
        result={result}
        setResult={setResult}
        contentData={contentData}
        layout="BrokerHomePageView"
        selectOptions={selectOptions}
        setContractInformation={setContractInformation}
        parentAction={parentAction}
        modelSubmitSuccess={modelSubmitSuccess}
        formik={formik}
        formName={`homePage`}
      />
    </div>
  );
};

export default BrokerHomePageView;
