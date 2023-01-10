import React, { Suspense, useEffect, useState } from 'react';
import FormGenerator from '../../../Cells/Form/FormGenerator';
//import { useSelector } from 'react-redux';
import SectionHeader from '../../../Molecules/SectionHeader/';
import { useDispatch, useSelector } from 'react-redux';
import { callConstants } from '../../../../Store/Slices/Entities/constants/index';
import { constantsList } from '../../../../Common/Constants/index';
import { Image, Linker, Icon } from '../../../Atoms';
import { onNextAPI } from '../../../../Store/Slices/Entities/response';
import { callLoggedUserEntity } from '../../../../Store/Slices/Auth/loggedUserEntity';
import { useHistory } from 'react-router-dom';
import dataService from '../../../../Common/Services/DataService';
import { Link } from 'react-router-dom';
import {reduxConstants} from '../../../../Common/Constants/index';

const AddBankAccount = (props) => {

  let loggedUserEntity = useSelector((store) => eval(reduxConstants.GetLoggedUserLegalEntity.uiPath)) || {};
  const { currentLanguage } = useSelector((storeState) => storeState.language);
  const [content, SetContent] = useState({});
    let history = useHistory();
  const dispatch = useDispatch();
  let { confirmationContent } = (content && content.layout) || {};
  let {
    submissionTextBefore,
    confirmationMessageTwo,
    confirmationMessage,
    confirmationImage = {},
    redirectURL,
    redirectMessage,
  } = confirmationContent || {};
  useEffect(() => {
    /* use effect to get AddBankAccount layout content dependent on language*/
    SetContent(() => require(`./Content/${currentLanguage}.json`));
  }, [currentLanguage]);

  useEffect(() => {
    /* useEffect to get all constants through API call */
    constantsList.forEach((element) => {
      dispatch(callConstants(element));
    });
  }, []);
  const breadcrumbs = [{ to: '', text: 'Home' }];

  

  const parentInputBlurAction = async (e, values, formik) => {
    dispatch(onNextAPI({ data: {}, isAPICallInProgress: true }));
    if (values && values.AddBankAccount) values.AddBankAccount.routingNumber = e.target.value;
    let newBankDetails = await dataService.getAPIResponse(
      { values },
      content.layout.actionCall.getBankDetailsUsingRoutingNumber
    );
  let holderName = `${ loggedUserEntity.legalEntityIdentity && loggedUserEntity.legalEntityIdentity.name || ''}`
    dispatch(onNextAPI({ data: {}, isAPICallInProgress: false }));
    if (newBankDetails.customer_name) {
      formik.setValues({
        ...values,
        AddBankAccount: {
          ...values.AddBankAccount,
          ...{ holderName : holderName},
          ...{ bankName: newBankDetails.customer_name },
          ...{ address: newBankDetails.address },
          ...{ additionalValues: newBankDetails },
        },
      });
    } else {
      formik.setValues({
        ...values,
        AddBankAccount: {
          ...{ holderName : holderName},
          ...values.AddBankAccount,
          bankName: '',
          ...{ address: newBankDetails.address },
          additionalValues: {},
        },
      });

      formik.setErrors({
        ...formik.errors,
        AddBankAccount: {
          ...formik.errors.AddBankAccount,
          routingNumber: 'Please enter valid routing number',
        },
      });
    }
  };

  let formSuccessAction = () => {

  const callUserLegalEntity = async () => {   
   await dispatch(callLoggedUserEntity(content.layout.updatedLoggedUserEntity, {"authReqData": {}}));
      history.push(content.layout.successRedirect);
         };
      
    return (
      <div>
        <div className="confirmation-container">
          <Image alt={confirmationImage.imgAlt} filename={confirmationImage.imgLink} />
          <h1 className="confirmation_message">
            {confirmationMessage}
            <br></br> {confirmationMessageTwo}{' '}
          </h1>
        </div>
        <div>
          <h1 className="ml-1 pl-4 confirmation_link">
            {submissionTextBefore}
            <Link onClick={callUserLegalEntity} > {`${redirectMessage}`}</Link>
          </h1>
        </div>
      </div>
    );
  };
  return (
    <div>
      <SectionHeader
        title="Add Bank Account"
        breadcrumbs={breadcrumbs}
        current="Add Bank Account"
      />
      <Suspense fallback={<div>Loading...</div>}>
        <div className="formWrapper">
          <FormGenerator
            content={content}
            formSuccessAction={formSuccessAction}
            parentInputBlurAction={parentInputBlurAction}
            {...props}
          />
        </div>
      </Suspense>
    </div>
  );
};

export default AddBankAccount;
