import React, { Suspense, useEffect, useState } from 'react';
import SectionHeader from '../../../Molecules/SectionHeader';
import { useSelector, useDispatch } from 'react-redux';
// import './styles.css';
import { Styles } from './styles'
import { APIRequestAction } from '../../../../Store/Slices/Entities/response';
import PaymentView from '../../../Tissues/PaymentView/index';
import { updateCallStatus } from '../../../../Store/Slices/Entities/response';
import { reduxConstants } from '../../../../Common/Constants/index';

const ViewPayment = (props) => {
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
      if (
        content.layout &&
        content.layout.actionCall &&
        content.layout.actionCall.getPaymentDetails
      ) {
        let searchFinancialOperations = await dispatch(
          APIRequestAction(
            { loggedUserEntity },
            content.layout.actionCall.searchFinancialOperations
          )
        );

        let paymentBuid = '';
        searchFinancialOperations &&
          searchFinancialOperations['_Result'] &&
          searchFinancialOperations['_Result'].length > 0 &&
          searchFinancialOperations['_Result'].forEach((element) => {
            if (element.transactionType == 'cttPayment') {
              paymentBuid = element.buid;
            }
          });

        let payment = await dispatch(
          APIRequestAction(
            { loggedUserEntity, values: { paymentBuid } },
            content.layout.actionCall.getPaymentDetails
          )
        );

        SetFormData(payment);
      }
    };
    Payments();
  }, [content, loggedUserEntity]);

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
          />
        </div>
      </Suspense>
    </div>
  );
};

export default ViewPayment;
