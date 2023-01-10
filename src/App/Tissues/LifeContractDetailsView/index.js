import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import './styles.css';
import CardGenerator from '../../Cells/Card/CardGenerator/index';
import CreateDataLists from '../../Utils/Helper/CreateDataLists';
import  {updateCallStatus } from '../../../Store/Slices/Entities/response';
import dataService from '../../../Common/Services/DataService';
import { APIRequestAction } from '../../../Store/Slices/Entities/response';
import {
  getElements
} from '../../../Store/Slices/Entities/response/index';

const LifeContractDetailsView = (props) => {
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
  const [selectOptions, setSelectOptions] = useState([]);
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

  const setContractInformation = async (buid) => {
    let contentDataInfo = contentData ? contentData : "";
    if (content.layout  && content.layout.actionCall && contentDataInfo &&
      contentDataInfo.panelsData && contentDataInfo.panelsData.ClientContractDetails) {
      let mappingLifeContract = null;
      let mappingListAmendments = null;
      let placementStyleName = [];
      if (contentDataInfo.panelsData.ClientContractDetails.metadata ) {
          mappingLifeContract = contentDataInfo.panelsData.ClientContractDetails.metadata.lifeContract || null;
      }
      if (contentDataInfo.panelsData.ClientContractDetails.placementStyle ) {
        placementStyleName = contentDataInfo.panelsData.ClientContractDetails.placementStyle;
      }

      let contractList = {listCard:{lifeContract:[]}};

      
          let contactListData = await dispatch(APIRequestAction({buid}, content.layout.actionCall.clientContractDetails));
          if (contactListData && contactListData.lifeContract ){
            contractList.listCard.lifeContract.push(contactListData.lifeContract) ;
          }
         

      CreateDataLists.updateCoverage(contractList.listCard.lifeContract);
      let listLifeContract = CreateDataLists.getDataList(
        contractList.listCard.lifeContract ? contractList.listCard.lifeContract : null, mappingLifeContract, '', constantsData);

      if (contractList) {
        contractList.listCard = {
          lifeContract: listLifeContract, 
          placementStyle: placementStyleName
        };
      }
      contractList.clientContractListener =  'true';
      SetFormData((prevFormData) => {
        return {
          ...prevFormData,
          ...contractList,
        };
      });
    }
  };

  useEffect(() => {
    /* function to use Node mapper to form Company Profile formData */
    let { contracts = [] } = onLoadResponseList || {};
    let newBuidList = [];
    contracts.length > 0 &&
    contracts.map((contractInfo) => {
        let internalPolicyIdentifier =
          ( contractInfo &&
            contractInfo.internalPolicyId) ||
          '';
        contractInfo &&
          newBuidList.push({
            value: contractInfo.buid || '',
            label: `Policy  ${internalPolicyIdentifier}`,
            status: contractInfo.status || '',
          });
      });
    setSelectOptions(newBuidList);
  }, [onLoadResponseList]);

  useEffect(() => {
    if (selectOptions.length > 0 && selectOptions[0].value && content.layout.actionCall) {
      setContractInformation(selectOptions[0].value);
    }
  }, [content, contentData.panelsData, selectOptions]);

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
          selectOptions={selectOptions}
          contentData={contentData}
          {...props}
        />
      </div>
    </>
  );

};


export default LifeContractDetailsView;
