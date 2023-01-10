import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import './styles.css';
import FormGenerator from '../../Cells/Form/FormGenerator';
import { Image, Linker} from '../../Atoms';
import $ from 'jquery';
import { onNextAPI } from '../../../Store/Slices/Entities/response';
import Loader from '../../Atoms/Loader';
import { APIRequestAction } from '../../../Store/Slices/Entities/response';
const ClientContractEndorsement = (props) => {
  const dispatch = useDispatch();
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

  let { onNextResponseList } = useSelector((storeState) => storeState.entities.response);
  let { onLoadResponseList } = useSelector((storeState) => storeState.entities.response);
  let { data: constantsData } = useSelector((storeState) => storeState.entities.constants);
  let [result, setResult] = useState({
    contracts: [ ]  ,
    tablesCard: {
      loans: [ ],
    },
  });
  let [tableSelectedRows, setTableSelectedRows] = useState([]);
  let [additionalFormikValue, setAdditionalFormikValue] = useState({
    LoanSelection: {},
  });

  let { confirmation } = (content && content.layout) || {};
  let {
    submissionTextBefore,
    confirmationMessageTwo,
    confirmationMessage,
    confirmationImage = {},
    redirectURL,
    redirectMessage,
  } = confirmation || {};

  const [uploadedFiles, setUploadedFiles] = useState({ claimBuid: '', uploadedFiles: {} });
  const [modelSubmitSuccess, setModelSubmitSuccess] = useState(false);

  let radioButtonParentAction = (event) => {
    setTableSelectedRows([]);
    let contractDetails = result.contracts.find((ele) => ele.contractBuid === event.target.value);
    let newadditionalFormikValue = {
      ...additionalFormikValue,
      LoanSelection: {
        ...additionalFormikValue.LoanSelection,
        ...{ contractDetails: contractDetails },
      },
    };
    setAdditionalFormikValue(newadditionalFormikValue);
  };

  let tableParentAction = (e, selectedRows) => {
    let selectedLoanDetails = [];

    selectedRows.forEach((contractBuid) => {
      result.tablesCard &&
        result.tablesCard.loans &&
        result.tablesCard.loans.forEach((curLn) => {
          const curLoanDetail = curLn.find((ele) => ele.loanBuid === contractBuid);
          if(curLoanDetail)
          selectedLoanDetails = [...selectedLoanDetails, curLoanDetail];
        });
    });

    let newadditionalFormikValue = {
      ...additionalFormikValue,
      LoanSelection: {
        ...additionalFormikValue.LoanSelection,
        ...{ loanDetails: selectedLoanDetails },
      },
    };
    setAdditionalFormikValue(newadditionalFormikValue);
  };

  let parentSubmit = (values) => {
    let contractBuid = '';
    let fileName = '';
    let code = '';
    if (
      onNextResponseList.GetDocumentEndorsement &&
      onNextResponseList.GetDocumentEndorsement._Result &&
      onNextResponseList.GetDocumentEndorsement._Result.length > 0 &&
      onNextResponseList.GetDocumentEndorsement._Result[0]
    ) {
      contractBuid = onNextResponseList.GetDocumentEndorsement._Result[0].bUID;
      fileName  = onNextResponseList.GetDocumentEndorsement._Result[0].name;
      code = onNextResponseList.GetDocumentEndorsement._Result[0].code;
    }

    setUploadedFiles({
      ...uploadedFiles,
      uploadedFiles: {
        ...uploadedFiles.uploadedFiles,
        [contractBuid]: values,
        fileName,
        code
      },
    });
    setModelSubmitSuccess(true);
  };
  let formSuccessAction = () => {
    let claimNumber = '';
    return (
      <div>
        <div className="confirmation-container">
          <Image alt={confirmationImage.imgAlt} filename={confirmationImage.imgLink} />
          <h1 className="confirmation_message">
            {confirmationMessage} {(claimNumber && claimNumber) || ''} <br></br>{' '}
            {confirmationMessageTwo}{' '}
          </h1>
        </div>
        <div>
          <h1 className="ml-1 pl-4 confirmation_link">
            {submissionTextBefore}
            <Linker to={redirectURL}>{`${redirectMessage}`}</Linker>
          </h1>
        </div>
      </div>
    );
  };

  const parentInputAction = async (e, values) => {
   
    values = { ...values, ...{ additionalValues: additionalFormikValue } };
    if(values && values.BuyBack && values.BuyBack.effectiveDate )
    values.BuyBack.effectiveDate  = e.target.value
    let principalBalanceForLoan = await dispatch(APIRequestAction(
      { values },
      content.layout.actionCall.getPrincipalBalanceForLoanAtDate
    ));
    dispatch(
      onNextAPI({
        GetPrincipalBalanceForLoan:  principalBalanceForLoan ,
        isAPICallInProgress: false,
      })
    );
  };

  let parentButtonAction = () => {
    setModelSubmitSuccess(false);
    $('#buyBack').modal('show');
  };

  const setLoanInformation = async (contracts) => {
    let newResult = { ...result };
    let newContracts = [...result.contracts];
    let newLoan = [...result.tablesCard.loans];
    for (let i = 0; i < contracts.length; i++) {
      let contract = {
        buid: contracts[i].buid,
        issuingCompanyCode: contracts[i].issuingCompanyCode,
      };
     
      let loanDetails = await dispatch(APIRequestAction(
        { contract },
        content.layout.actionCall.getLoanPolicyDetails
      ));

      if (loanDetails && loanDetails.loanDetails && loanDetails.loanDetails.length > 0) {
        let updatedContract = {
          ...contracts[i],
          ...{ contractBuid: contracts[i].buid },
          ...{ endDate: loanDetails.loanDetails[0].endDate },
        };

        newLoan.push(loanDetails.loanDetails);
        newContracts.push(updatedContract);
      }
    }
    newResult.tablesCard.loans = newLoan;
    newResult.contracts = newContracts;
    setResult(newResult);
  };

  useEffect(() => {
    let { contracts = [] } = onLoadResponseList || {};
    if (contracts && contracts.length > 0 &&  content.layout && content.layout.actionCall && content.layout.actionCall.getLoanPolicyDetails) {
      //contracts.forEach((curContract) => {
      setLoanInformation(contracts);
      //});
    }
  }, [onLoadResponseList.contracts, content.layout]);

  return (
    <>
      <div>
        <FormGenerator
          key={`${`index`} element`}
          contentData={contentData}
          {...props}
          result={result}
          tableParentAction={tableParentAction}
          radioButtonParentAction={radioButtonParentAction}
          additionalFormikValue={additionalFormikValue}
          setAdditionalFormikValue={setAdditionalFormikValue}
          parentButtonAction={parentButtonAction}
          formSuccessAction={formSuccessAction}
          finalSubmitValue={uploadedFiles}
          parentInputAction={parentInputAction}
          modelSubmitSuccess={modelSubmitSuccess}
          parentSubmit={parentSubmit}
        />
      </div>
    </>
  );
};

export default ClientContractEndorsement;
