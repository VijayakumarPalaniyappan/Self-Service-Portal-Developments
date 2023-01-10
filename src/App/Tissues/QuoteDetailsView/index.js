import React, { useState, useEffect } from 'react';
import CardGenerator from '../../Cells/Card/CardGenerator/index'
import CreateDataLists from '../../Utils/Helper/CreateDataLists';
import { useSelector, useDispatch } from 'react-redux';
import './styles.css';
import  {updateCallStatus } from '../../../Store/Slices/Entities/response';
import dataService from '../../../Common/Services/DataService';
import { APIRequestAction } from '../../../Store/Slices/Entities/response';
import {
  getElements
} from '../../../Store/Slices/Entities/response/index';

// import default minimal styling or your own styling
const QuoteDetailsView = (props) => {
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
  const [selectOptions, setSelectOptions] = useState([]);

  let { onLogin , onLoadResponseList = {}} = useSelector((storeState) => storeState.entities.response);
  let  {Quotes = {}} = onLoadResponseList  || {};
  let [result, setResult] = useState({});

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
    if (content.layout && buid && contentData.panelsData && contentData.panelsData.ViewQuote && content.layout.actionCall) {
      let mappingListCover = null;
      let placementStyleName = [];
      if (contentData.panelsData.ViewQuote.metadata ) {
        mappingListCover = contentData.panelsData.ViewQuote.metadata.prodAndCoverage || null;
      }
      if (contentData.panelsData.ViewQuote.placementStyle) {
        placementStyleName = contentData.panelsData.ViewQuote.placementStyle;
      }
      

      let payment = await dispatch(APIRequestAction({ buid }, content.layout.actionCall.viewQuote));
     
  
      if (payment.listCard.prodAndCoverage) {
        payment.listCard.prodAndCoverage = CreateDataLists.updateSubscribedBenefits(
          payment.listCard.prodAndCoverage
        );
        payment.listCard.eligibleMemberClasses = CreateDataLists.updatePlanApplicable(
          payment.listCard.prodAndCoverage
        );
      }
  
      let listCoverage = CreateDataLists.getDataList(payment.listCard ? payment.listCard.prodAndCoverage : null,
        mappingListCover ,"");
      
      if (payment){
        payment.listCard = {
          prodAndCoverage: listCoverage,
          placementStyle: placementStyleName
        };
      }

      SetFormData((prevFormData) => {
        payment.addCoverageListener = prevFormData.addCoverageListener == "true" ? "false" : "true";
        return {
          ...prevFormData,
          ...payment,
        };
      });
  
      return payment;
    }
  };

  useEffect(() => {
    /* function to use Node mapper to form Company Profile formData */
    let { quoteList } = Quotes || {};
    let newBuidList = [];
    quoteList && quoteList.length > 0 &&
    quoteList.map((curQuote) => {
        newBuidList.push({
            value: curQuote.plainQuoteNumber,
            label: `${curQuote.quoteNumber}`,
            status: curQuote.quoteStatus || '',
          });
      });
    setSelectOptions(newBuidList);
  }, [onLogin]);

  useEffect(() => {
    if (selectOptions.length > 0 && selectOptions[0].value) {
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
  );
};
// QuoteDetailsView.propTypes = {
 
// };

export default QuoteDetailsView;
