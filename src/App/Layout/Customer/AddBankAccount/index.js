import React, { Suspense, useEffect, useState } from 'react';
import FormGenerator from '../../../Cells/Form/FormGenerator';
//import { useSelector } from 'react-redux';
import SectionHeader from '../../../Molecules/SectionHeader/';
import { useDispatch, useSelector } from 'react-redux';
import { callConstants } from '../../../../Store/Slices/Entities/constants/index';
import { constantsList } from '../../../../Common/Constants/index';
import { Image, Linker, Icon } from '../../../Atoms';
import { onNextAPI } from '../../../../Store/Slices/Entities/response';
import {reduxConstants} from '../../../../Common/Constants/index';
import dataService from '../../../../Common/Services/DataService';
const AddBankAccount = (props) => {
  let loggedUserEntity = useSelector((store) => eval(reduxConstants.GetLoggedUserLegalEntity.uiPath)) || {};
  const { currentLanguage } = useSelector((storeState) => storeState.language);
  const [content, SetContent] = useState({});
  const dispatch = useDispatch();
  let { confirmation } = (content && content.layout) || {};
  let {
    submissionTextBefore,
    confirmationMessageTwo,
    confirmationMessage,
    confirmationImage = {},
    redirectURL,
    redirectMessage,
  } = confirmation || {};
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


  const parentInputBlurAction = async (e, values, formik) => {
    dispatch(onNextAPI({ data: {}, isAPICallInProgress: true }));
    if (values && values.AddBankAccount) values.AddBankAccount.routingNumber = e.target.value;
    let newBankDetails = await dataService.getAPIResponse(
      { values },
      content.layout.actionCall.getBankDetailsUsingRoutingNumber
    );
    dispatch(onNextAPI({ data: {}, isAPICallInProgress: false }));

    let holderName = `${loggedUserEntity.personIdentityHistories && loggedUserEntity.personIdentityHistories[0].personIdentity.shortName || ''  } ${loggedUserEntity.personIdentityHistories && loggedUserEntity.personIdentityHistories[0].personIdentity.name || ''  }`;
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
         holderName : holderName,
        AddBankAccount: {
          ...values.AddBankAccount,
          ...{ holderName : holderName},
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
            <Linker to={redirectURL}>{`${redirectMessage}`}</Linker>
          </h1>
        </div>
      </div>
    );
  };
  return (
    <div>
   
       <SectionHeader
        title={content.layout && content.layout.sectionHeader && content.layout.sectionHeader.title}
        breadcrumbs={
          content.layout && content.layout.sectionHeader && content.layout.sectionHeader.breadcrumbs
        }
        current={
          content.layout && content.layout.sectionHeader && content.layout.sectionHeader.current
        }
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
