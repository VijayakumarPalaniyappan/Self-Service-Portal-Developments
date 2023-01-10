import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import './styles.css';
import Elementor from '../../Cells/Form/Elementor/index';
import { useSelector, useDispatch } from 'react-redux';
import Loader from '../../Atoms/Loader';
import dataService from '../../../Common/Services/DataService';
import { APIRequestAction } from '../../../Store/Slices/Entities/response';
import { onLoadAPI } from '../../../Store/Slices/Entities/response';
import {
  getElements
} from '../../../Store/Slices/Entities/response/index';
import {reduxConstants} from '../../../Common/Constants/index';

const CustomerHomePageView = (props) => {
  const { content = {} } = props || {};
  const { layout = {} } = props.content || {};
  const [formData, SetFormData] = useState({});
  const dispatch = useDispatch();
  const reduxEntryPath = reduxConstants.GetLoggedUserLegalEntity.entryPath;
  let loggedUserEntity = useSelector((store) => eval(reduxConstants.GetLoggedUserLegalEntity.apiPath)) || {};
  let { onLoadResponseList } = useSelector((storeState) => storeState.entities.response);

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
  let { isAPICallInProgress } = useSelector((storeState) => storeState.entities.response);

  const getPanles = async (formName) => {
    if (content.layout && content.layout.viewType) {
      /* function to get forms from node using formData */
      let panels = {};
      panels = await dispatch(getElements(
        (content.layout && content.layout.viewType && `${content.layout.viewType}`) || '',
        content,
        (content.layout && content.layout.viewType && `${content.layout.viewType}`) || '',
        SetContentData
      ));
      SetContentData((prevContentData) => ({
        ...prevContentData,
        panelsData: { ...panels },
      }));
    }
  };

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
  }, [content.layout, props.currentLanguage]);

  const setData = async (contracts, claims, contact, invoices) => {
    let data = {
      viewHeader: contact.viewHeader,
      tablesCard: {
        contracts: contracts ? contracts.contracts : [],
        claims: claims ? claims.claims : [],
      },
      viewContact: contact.contact,
      Payments: invoices,
    };
    SetFormData(data);
  };

  useEffect(() => {
    /* function to use Node mapper to form Company Profile formData */
    const Contracts = async () => {
      if (layout.actionCall && layout.actionCall.searchClaims && loggedUserEntity) {
     //  
        let buid = loggedUserEntity[reduxEntryPath] && loggedUserEntity[reduxEntryPath].clientId ? loggedUserEntity[reduxEntryPath].clientId.buid : '';
        let contracts;
        if (onLoadResponseList && onLoadResponseList.contracts) {
          contracts = { contracts: onLoadResponseList.contracts || [] };
        } else {
          contracts = await dispatch(APIRequestAction({ buid },layout.actionCall.searchClientPolicies))
        }
        let claims =   await dispatch(APIRequestAction({ buid }, layout.actionCall.searchClaims));
        let contact =  await  dispatch(APIRequestAction(
          loggedUserEntity,
          layout.actionCall.clientContactDetails
        ));
        let getAllPossibleAccountsForClient = await  dispatch( APIRequestAction(
          { loggedUserEntity },
          content.layout.actionCall.getAllPossibleAccountsForClient
        ));       
        let reqBody = {};
        if (getAllPossibleAccountsForClient && getAllPossibleAccountsForClient.loanInfo) {
          reqBody = {
            values: { buid: getAllPossibleAccountsForClient.loanInfo.possibleAccountBuid },
          };
        }

        let searchAccountOperationsWithCriteria = await dispatch(APIRequestAction(
          { ...reqBody },
          content.layout.actionCall.searchAccountOperationsWithCriteria
        ));

        let invoices = await dispatch(APIRequestAction(
          { loggedUserEntity },
          content.layout.actionCall.getInvoice
        ));
        if (
          searchAccountOperationsWithCriteria &&
          searchAccountOperationsWithCriteria.disbursementCard
        ) {
        invoices = {
          ...invoices,
          disbursementCard: {
            ...invoices.disbursementCard,
            ...searchAccountOperationsWithCriteria.disbursementCard,
          },
        };
      }
        dispatch(
          onLoadAPI({
            contracts: contracts ? contracts.contracts : [],
            isAPICallInProgress: false,
          })
        );
        dispatch(
          onLoadAPI({
            claims: claims ? claims.claims : [],
            isAPICallInProgress: false,
          })
        );
        setData(contracts, claims, contact, invoices);
      }
    };
    Contracts();
  }, [content]);

  if (isAPICallInProgress) {
    /* loader to show untill API call gets completed */
    return <Loader loading={isAPICallInProgress} />;
  }

  return (
    <div className={`${layout.formType === 'searchForm' ? 'searchContainer' : 'container-fluid'}`}>
      {
        <div className="row">
          <div className={`col-sm-9 col-md-12  stepFormWrapper px-md-5  col-lg-12 py-4`}>
            <div className={`${props.cardBorder || ''}`}>
              {content.layout &&
                content.layout.viewType &&
                contentData.panelsData &&
                contentData.panelsData[content.layout.viewType] &&
                contentData.panelsData[content.layout.viewType].cards &&
                contentData.panelsData[content.layout.viewType].cards.length > 0 &&
                contentData.panelsData[content.layout.viewType].cards.map((element, index) => {
                  return (
                    <Elementor
                      key={element.name ? element.name + index : 'id' + index}
                      element={element}
                      constantsList={{}}
                      image={element.image}
                      cardMembers={element.cardMembers}
                      result={result}
                      formData={formData}
                      contentClassName="disbursement-card-element-content"
                      {...props}
                    />
                  );
                })}
            </div>
          </div>
        </div>
      }{' '}
    </div>
  );
};
CustomerHomePageView.propTypes = {
  layout: PropTypes.string,
};

export default CustomerHomePageView;
