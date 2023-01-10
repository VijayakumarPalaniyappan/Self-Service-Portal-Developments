import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import './styles.css';
import CardGenerator from '../../Cells/Card/CardGenerator/index';
import formService from '../../../Common/Services/FormService';
import CreateDataLists from '../../Utils/Helper/CreateDataLists';
import  {updateCallStatus } from '../../../Store/Slices/Entities/response';
import dataService from '../../../Common/Services/DataService';
import { APIRequestAction } from '../../../Store/Slices/Entities/response';
import {
  getElements,
  
} from '../../../Store/Slices/Entities/response/index';


const ClientContractDetailsView = (props) => {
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

  const [formData, SetFormData] = useState({});
  let { data: constantsData } = useSelector((storeState) => storeState.entities.constants);
  let { onLoadResponseList } = useSelector((storeState) => storeState.entities.response);
  let [result, setResult] = useState({});

  const getPanles = async () => {
    if (content.layout && content.layout.viewType) {
      /* function to get forms from node using formData */
      let panels = {};
      panels = await dispatch(getElements(
        (content.layout && content.layout.viewType && `${content.layout.viewType}`) ||
          '',
        content,
        (content.layout && content.layout.viewType && `${content.layout.viewType}`) ||
          '',
        SetContentData
      ));
      SetContentData((prevContentData) => ({
        ...prevContentData,
        panelsData: { ...panels },
      }));
    }
  };

  const setContractInformation = async (contracts, contentDataInfo) => {
    if (content.layout  && content.layout.actionCall && contracts && contentDataInfo.panelsData && contentDataInfo.panelsData.ClientContractDetails) {
      let mappingListContractLoan = null;
      let mappingListAmendments = null;
      let placementStyleName = [];
      if (contentDataInfo.panelsData.ClientContractDetails.metadata ) {
          mappingListContractLoan = contentDataInfo.panelsData.ClientContractDetails.metadata.contractAndLoan || null;
          mappingListAmendments = contentDataInfo.panelsData.ClientContractDetails.metadata.contractAmendments || null;
      }
      if (contentDataInfo.panelsData.ClientContractDetails.placementStyle ) {
        placementStyleName = contentDataInfo.panelsData.ClientContractDetails.placementStyle;
      }
      
      let contractList = {listCard:{contractAndLoan:[], contractAmendments:[]}};

      
      for (let i = 0; i < contracts.length; i++) {
          let contract = {buid: contracts[i].buid}

          let contactListData = await dispatch(APIRequestAction({contract}, content.layout.actionCall.clientContractDetails));
          if (contactListData && contactListData.contractAndLoan ){
            contractList.listCard.contractAndLoan.push(contactListData.contractAndLoan) ;
          }

          let contractEndorsements = await dispatch(APIRequestAction({contract}, content.layout.actionCall.contractEndorsements));
          if (contractEndorsements && Array.isArray(contractEndorsements._Result) && contractEndorsements._Result.length>0){
            contractList.listCard.contractAmendments.push(contractEndorsements._Result[0]) ;
          }
      }
     

      CreateDataLists.updateCoverage(contractList.listCard.contractAndLoan);
      let listContractLoan = CreateDataLists.getDataList(
        contractList.listCard.contractAndLoan ? contractList.listCard.contractAndLoan : null, mappingListContractLoan, '', constantsData);
      
      let listAmendments = CreateDataLists.getDataList(
          contractList.listCard.contractAmendments ? contractList.listCard.contractAmendments : null, mappingListAmendments, '', '');
      if (contractList) {
        contractList.listCard = {
          contractAndLoan: listContractLoan, 
          contractAmendments: listAmendments,
          placementStyle: placementStyleName
        };
      }
      contractList.clientContractListener =  'true';
      SetFormData(contractList);
    }
  };

  useEffect(() => {
      let contracts = onLoadResponseList && onLoadResponseList.contracts ? onLoadResponseList.contracts : null;
      setContractInformation(contracts, contentData);
  }, [content, contentData]);

  useEffect(() => {
    /* use effect to get forms which contains element properties */
    setResult(formData);
  }, [formData]);

  useEffect(() => {
    /* use effect to get forms which contains element properties */
    const callForms = async () => {
      await getPanles();
    };
    callForms();
  }, [content.layout]);

  return (
    <>
      <div>
        <CardGenerator
          key={`${`index`} element`}
          result={result}
          setContractInformation={setContractInformation}
          formData={formData}
          contentData={contentData}
          {...props}
        />
      </div>
    </>
  );

};

// ClientContractDetailsView.propTypes = {

// };

export default ClientContractDetailsView;
