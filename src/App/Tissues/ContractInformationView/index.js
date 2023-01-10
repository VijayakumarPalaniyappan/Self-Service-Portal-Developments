import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import './styles.css';
import CardGenerator from '../../Cells/Card/CardGenerator/index';
import formService from '../../../Common/Services/FormService';
import Modal from '../../Molecules/Modal';
import CreateDataLists from '../../Utils/Helper/CreateDataLists';
import  {updateCallStatus } from '../../../Store/Slices/Entities/response';
import dataService from '../../../Common/Services/DataService';
import { APIRequestAction } from '../../../Store/Slices/Entities/response';
import {
  getElements
} from '../../../Store/Slices/Entities/response/index';

import * as Yup from 'yup';
import { useFormik } from 'formik';
import {reduxConstants} from '../../../Common/Constants/index';
const ContractInformationView = (props) => {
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
  let gbpForLegalEntity = useSelector((storeState) => eval(reduxConstants.GetGbpForLegalEntity.uiPath)) || {};

  const [formData, SetFormData] = useState({});
  let { data: constantsData } = useSelector((storeState) => storeState.entities.constants);
  let [result, setResult] = useState({});
  const [selectOptions, setSelectOptions] = useState([]);

  const getPanles = async (formName) => {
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
    if (content.layout  && content.layout.actionCall && buid && contentData.panelsData && contentData.panelsData.ContractInformation) {
      let mappingListCover = null;
      let mappingListBill = null;
      let placementStyleName = [];
      if (contentData.panelsData.ContractInformation.metadata ) {
          mappingListCover = contentData.panelsData.ContractInformation.metadata.prodAndCoverage || null;
          mappingListBill = contentData.panelsData.ContractInformation.metadata.billDescInformation || null;
      }
      if (contentData.panelsData.ContractInformation.placementStyle) {
        placementStyleName = contentData.panelsData.ContractInformation.placementStyle;
      }
     
      let payment = await dispatch(APIRequestAction({ buid }, content.layout.actionCall.getContractInformation));
     
      if (payment.listCard.prodAndCoverage) {
        payment.listCard.eligibleMemberClasses = CreateDataLists.updatePlanApplicable(
          payment.listCard.prodAndCoverage
        );
      }

      let listCoverage = CreateDataLists.getDataList(
        payment.listCard ? payment.listCard.prodAndCoverage : null,
        mappingListCover,
        '',
        constantsData
      );
      let listBill = CreateDataLists.getDataList(
        payment.listCard ? payment.listCard.billDescInformation : null,
        mappingListBill,
        ''
      );

      if (payment) {
        payment.listCard = {
          prodAndCoverage: listCoverage,
          billDescInformation: listBill,
          placementStyle: placementStyleName
        };
      }

      SetFormData((prevFormData) => {
        payment.addBillListener = prevFormData.addBillListener == 'true' ? 'false' : 'true';
        payment.addCoverageListener = prevFormData.addCoverageListener == 'true' ? 'false' : 'true';
        return {
          ...prevFormData,
          ...payment,
        };
      });

      return payment;
    }
  };

  const setResultData = (data, filterValue) => {
    if (data.listCard && data.listCard.billDescInformation) {
      let mappingListBill = null;
      if (contentData.panelsData && contentData.panelsData.ContractInformation &&
        contentData.panelsData.ContractInformation.metadata ) {
          mappingListBill = contentData.panelsData.ContractInformation.metadata.billDescInformation || null;
      }
      let listBill = CreateDataLists.getDataList(
        data.listCard.billDescInformation,
        mappingListBill,
        filterValue
      );
      data.listCard.billDescInformation = listBill;
      data.addBillListener = data.addBillListener == 'true' ? 'false' : 'true';
      SetFormData((prevFormData) => {
        return {
          ...prevFormData,
          ...data,
        };
      });
    }
  };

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
  }, [gbpForLegalEntity]);

  useEffect(() => {
    if (selectOptions.length > 0 && selectOptions[0].value && content.layout.actionCall) {
      let payment = setContractInformation(selectOptions[0].value);
      SetFormData(payment);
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
      <Modal
        {...props}
        modalTitle={content && content.modalConfig && content.modalConfig.modalTitle}
        modalId={content && content.modalConfig && content.modalConfig.modalId}
        modalDialog={content && content.modalConfig && content.modalConfig.modalDialog}
        modalBody={content && content.modalConfig && content.modalConfig.modalBody}
        footerElements={content && content.modalConfig && content.modalConfig.footerElements}
        elements={[
          (content &&
            content.layout &&
            content.layout.viewType &&
            contentData &&
            contentData.panelsData &&
            contentData.panelsData[content.layout.viewType] &&
            contentData.panelsData[content.layout.viewType].manageFiles) ||
            [],
        ]}
      />
      <div>
        <CardGenerator
          key={`${`index`} element`}
          result={result}
          setContractInformation={setContractInformation}
          setResultData={setResultData}
          formData={formData}
          selectOptions={selectOptions}
          contentData={contentData}
          {...props}
          formName= {`contactInformation`}
        />
      </div>
    </>
  );

};

// ContractInformationView.propTypes = {

// };

export default ContractInformationView;
