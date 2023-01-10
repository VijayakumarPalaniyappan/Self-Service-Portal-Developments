import React, { useState} from 'react';
import { useDispatch } from 'react-redux';
import './styles.css';
import FormGenerator from '../../Cells/Form/FormGenerator';
import { Image, Linker } from '../../Atoms';
const CustomerMakePayment = (props) => {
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
  let [result, setResult] = useState({
    contracts: [ ]  ,
    tablesCard: {
      loans: [ ],
    },
  });

  let { confirmation } = (content && content.layout) || {};
  let {
    submissionTextBefore,
    confirmationMessageTwo,
    confirmationMessage,
    confirmationImage = {},
    redirectURL,
    redirectMessage,
  } = confirmation || {};

  let formSuccessAction = () => {
    let claimNumber = '';
    return (
      <div>
        <div className="confirmation-container">
          <Image alt={confirmationImage.imgAlt} filename={confirmationImage.imgLink} />
          <h1 className="confirmation_message">
            {confirmationMessage} {(claimNumber && claimNumber) || ''} <br></br>{' '}
            {confirmationMessageTwo}{' '}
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
    <>
      <div>
    
          <FormGenerator
            key={`${`index`} element`}
            contentData={contentData}
            {...props}
            result={result}
            formSuccessAction={formSuccessAction}
          />
      </div>

    </>
  );
};

export default CustomerMakePayment;
