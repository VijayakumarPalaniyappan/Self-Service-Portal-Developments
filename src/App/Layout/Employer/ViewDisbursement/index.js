import React, { Suspense, useEffect, useState } from 'react';
//import { useSelector } from 'react-redux';
import SectionHeader from '../../../Molecules/SectionHeader';
import { useDispatch, useSelector } from 'react-redux';
// import './styles.css';
import { Styles } from './styles';
import { updateCallStatus } from '../../../../Store/Slices/Entities/response';
import { APIRequestAction } from '../../../../Store/Slices/Entities/response';
import PaymentView from '../../../Tissues/PaymentView/index';
import { reduxConstants } from '../../../../Common/Constants/index';
import { onNextAPI } from '../../../../Store/Slices/Entities/response';

const ViewDisbursement = (props) => {
  const dispatch = useDispatch();
  const { currentLanguage } = useSelector((storeState) => {
    return storeState.language;
  });
  let loggedUserEntity =
    useSelector((store) => eval(reduxConstants.GetLoggedUserLegalEntity.apiPath)) || {};
  const [content, SetContent] = useState({});
  const [formData, SetFormData] = useState({});

  useEffect(() => {
    /* use effect to get Company Profile layout content dependent on language */
    let contentInfo = require(`./Content/${currentLanguage}.json`);
    if (contentInfo) SetContent(contentInfo);
  }, [currentLanguage, props.layout]);

  useEffect(() => {
    /* function to use Node mapper to form Company Profile formData */
    const Payments = async () => {
      if (content.layout && content.layout.actionCall) {
        dispatch(onNextAPI({ data: {}, isAPICallInProgress: true }));
        let searchFinancialOperations = await dispatch(
          APIRequestAction(
            { loggedUserEntity },
            content.layout.actionCall.searchFinancialOperations
          )
        );
        // console.log(searchFinancialOperations);
        let disbursementBuid = '';
        searchFinancialOperations &&
          searchFinancialOperations['_Result'] &&
          searchFinancialOperations['_Result'].length > 0 &&
          searchFinancialOperations['_Result'].forEach((element) => {
            // console.log(element);
            if (element.transactionType == 'cttDisbursement') {
              disbursementBuid = element.buid;
            }
          });
  
        let payment = await dispatch(
          APIRequestAction(
            { loggedUserEntity, values: { disbursementBuid } },
            content.layout.actionCall.getViewDisbursement
          )
        );

        SetFormData(payment);
      }
      dispatch(onNextAPI({ data: {}, isAPICallInProgress: false }));
    };
    Payments();
  }, [content]);
  const breadcrumbs = [
    { to: '', text: 'Invoice & Payment' },
    { to: '/viewdisbursement', text: 'Invoice & Payment History' },
  ];

  return (
    <div>
      <Styles />
      <SectionHeader
        title={(content.view && content.view.title) || ''}
        breadcrumbs={breadcrumbs}
        current={(content.view && content.view.displayName) || ''}
        leftcolumnclass="col-sm-12"
      />
      <Suspense fallback={<div>Loading...</div>}>
        <div className="groupInfoWrapper">
          <PaymentView
            content={content}
            dispalyMode={true}
            cardBorder="panel-card-border"
            showTitle={true}
            formData={formData}
            {...props}
            currentLanguage={currentLanguage}
          />
        </div>
      </Suspense>
    </div>
  );
};

export default ViewDisbursement;
