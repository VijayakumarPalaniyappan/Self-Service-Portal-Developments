import React, { Suspense, useEffect, useState } from 'react';
import FormGenerator from '../../../Cells/Form/FormGenerator';
import { useSelector } from 'react-redux';
import SectionHeader from '../../../Molecules/SectionHeader';
import _ from 'lodash';
import { Image, Linker, Icon } from '../../../Atoms';
import Modal from '../../../Molecules/Modal';
import $ from 'jquery';
import './style.css';
const ClaimDeclaration = (props) => {
  const { currentLanguage } = useSelector((storeState) => storeState.language);
  let { onLogin } = useSelector((storeState) => storeState.entities.response);
  let { onNextResponseList } = useSelector((storeState) => storeState.entities.response);
  const [content, SetContent] = useState({});
  const [skipForm, setSkipForm] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState({ claimBuid: '', uploadedFiles: {} });
  const [currentDocument, setCurrentDocument] = useState('');

  const [modelSubmitSuccess, setModelSubmitSuccess] = useState(false);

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
    let claimNumber =
      (onNextResponseList.CreateOrUpdateClaim &&
        onNextResponseList.CreateOrUpdateClaim._Result &&
        onNextResponseList.CreateOrUpdateClaim._Result.claim &&
        onNextResponseList.CreateOrUpdateClaim._Result.name) ||
      '';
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

  let skipAction = (formName, response) => {
    if (content.forms && content.forms[formName] && content.forms[formName].skipFormPath) {
      let desObj = _.get(response, content.forms[formName].skipFormPath, []);
      if (!desObj.length > 0) {
        setSkipForm(true);
      } else {
        return false;
      }
    } else {
      return false;
    }
  };

  let parentSubmit = (values) => {
    let claimBuid =
      (onNextResponseList.CreateOrUpdateClaim &&
        onNextResponseList.CreateOrUpdateClaim._Result &&
        onNextResponseList.CreateOrUpdateClaim._Result.bUID &&
        onNextResponseList.CreateOrUpdateClaim._Result.bUID) ||
      '';
    setUploadedFiles({
      ...uploadedFiles,
      claimBuid: claimBuid,
      uploadedFiles: {
        ...uploadedFiles.uploadedFiles,
        [currentDocument]: values,
      },
    });

    setModelSubmitSuccess(true);
  };

  let parentOnClick = (curDocBUID) => { 
    setModelSubmitSuccess(false);
    $('#claimUpload').modal('show');
    setCurrentDocument(curDocBUID);
  };
  const [result, setResult] = useState({
    tablesCard: {
      Claims: [],
    },
  });
  useEffect(() => {
    SetContent(() => require(`./Content/${currentLanguage}.json`));
  }, [currentLanguage]);

  useEffect(() => {
    let docRequest = [];

    if (
      onNextResponseList.GetDocumentRequests &&
      onNextResponseList.GetDocumentRequests._Result &&
      onNextResponseList.GetDocumentRequests._Result.requirementRequests &&
      onNextResponseList.GetDocumentRequests._Result.requirementRequests.length > 0
    ) {
      onNextResponseList.GetDocumentRequests._Result.requirementRequests.forEach((element) => {
        let returnData = {
          objectBUID: element.bUID,
          documentDescBUID: element.documentDescIdentifier.bUID,
          status: element.requirementRequest.actionStatus,
          description: element.documentDescIdentifier.name,
          uploadAction: (
           

             <Image alt={'upload_doc'} 
             hideDefaultClass = {true}
              onClick={() => parentOnClick(element.documentDescIdentifier.bUID)} filename={'upload_doc.png'} />
          ),
        };

        docRequest = [...docRequest, returnData];
      });
    }
    setResult((prevContentData) => {
      return {
        ...prevContentData,
        tablesCard: {
          ...prevContentData.tablesCard,

          ...{ Claims: docRequest },
        },
      };
    });
  }, [onNextResponseList.GetDocumentRequests]);

  let tableParentAction = (cellContent, cellIndex, tableName) => {
    return true;
  };

  return (
    <div>
      <SectionHeader
        title={ content.layout && content.layout.sectionHeader&&content.layout.sectionHeader.title}
        breadcrumbs={ content.layout && content.layout.sectionHeader&&content.layout.sectionHeader.breadcrumbs}
        current={ content.layout && content.layout.sectionHeader&&content.layout.sectionHeader.current}
      />
      <Suspense fallback={<div>Loading...</div>}>
        <div className="formWrapper">
          <FormGenerator
            content={content}
            {...props}
            currentLanguage={currentLanguage}
            tableParentAction={tableParentAction}
            result={result}
            skipAction={skipAction}
            skipForm={skipForm}
            formSuccessAction={formSuccessAction}
            finalSubmitValue={uploadedFiles}
          />
        </div>
      </Suspense>
      <Modal
        {...props}
        modalTitle={content && content.modalConfig && content.modalConfig.modalTitle}
        modalId={content && content.modalConfig && content.modalConfig.modalId}
        modalDialog={content && content.modalConfig && content.modalConfig.modalDialog}
        modalBody={content && content.modalConfig && content.modalConfig.modalBody}
        footerElements={content && content.modalConfig && content.modalConfig.footerElements}
        confirmationMessage={'Validated successfully.'}
        confirmationImage={{
          imgLink: 'icon_success.png',
          imgAlt: 'Divisions',
        }}
        modelSubmitSuccess={modelSubmitSuccess}
        parentSubmit={parentSubmit}
        uploadValues={uploadedFiles[currentDocument]}
        elements={content && content.modalConfig && content.modalConfig.bodyElements}
      />
    </div>
  );
};

export default ClaimDeclaration;
