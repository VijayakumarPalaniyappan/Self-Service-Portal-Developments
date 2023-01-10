import React, { Suspense, useEffect, useState } from 'react';
import SectionHeader from '../../../Molecules/SectionHeader';
import { useSelector, useDispatch } from 'react-redux';

import { updateCallStatus } from '../../../../Store/Slices/Entities/response';
// import './styles.css';
import { Styles } from './styles';
import { APIRequestAction } from '../../../../Store/Slices/Entities/response';
import PaymentView from '../../../Tissues/PaymentView/index';
import { reduxConstants } from '../../../../Common/Constants/index';

const ViewBills = (props) => {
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
    const getBills = async () => {
      if (content.layout && content.layout.actionCall && content.layout.actionCall.viewBills) {
        let bills = await dispatch(
          APIRequestAction({ loggedUserEntity }, content.layout.actionCall.viewBills)
        );
        let billsData = {
          tablesCard: {
            bills: bills ? bills.bills : [],
          },
        };

        SetFormData(billsData);
      }
    };
    getBills();
  }, [content, loggedUserEntity]);

  const breadcrumbs = [{ to: '', text: 'Bills' }];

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

export default ViewBills;
