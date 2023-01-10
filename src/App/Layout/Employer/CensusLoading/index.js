import React, { Suspense, useEffect, useState } from 'react';

import SectionHeader from '../../../Molecules/SectionHeader';
import { useDispatch, useSelector } from 'react-redux';
import { callConstants } from '../../../../Store/Slices/Entities/constants/index';
import { constantsList } from '../../../../Common/Constants/index';
import Elementor from '../../../Cells/Form/Elementor/index';
import Modal from '../../../Molecules/Modal';

import $ from 'jquery';
const CensusLoading = (props) => {
  const { currentLanguage } = useSelector((storeState) => storeState.language);
  const [content, SetContent] = useState({});

  const [modelSubmitSuccess, setModelSubmitSuccess] = useState(false);
  const dispatch = useDispatch();
  useEffect(() => {
    /* use effect to get AddEmployee layout content dependent on language*/
    SetContent(() => require(`./Content/${currentLanguage}.json`));
  }, [currentLanguage]);

  useEffect(() => {
    /* useEffect to get all constants through API call */
    constantsList.forEach((element) => {
      dispatch(callConstants(element));
    });
  }, []);

  const parentSubmit = (values) => {
   setModelSubmitSuccess(true);
    $('#censusLoadingInLayout').modal('show');
  };
  const breadcrumbs = [{ to: '', text: 'Employee' }];
  let uploadElement = {
    type: 'fileUploader',
    name: 'doc-file-uploader',
    label: '',
    placement: 'col-lg-12 col-sm-12',
    validations: {},
    config: {
      headerText: 'Upload Census File',
      uploadHandleProcess:'convertToBase64',
      browserButton: {
        dropperText: 'Drag and drop file here to upload',
        label: 'Browse and Upload',
        acceptFileLists:['.pdf'],
        maxSizeWidth:300,
        maxSizeHeigth:1024
      },
      submitButton: {
        label: 'Process',
        sheetName: 'employeesDetails',
        extensionType: 'xlsx',
      },
      processButton: {
        label: 'Process',
      },
      deleteButton: {
        label: 'Browse and Upload',
      },
    },
  };

  return (
    <div>
      <SectionHeader title="Census Loading" breadcrumbs={breadcrumbs} current="Census Loading" />
      <Suspense fallback={<div>Loading...</div>}>
        <div className="formUploadCoverWrapper">
          <Modal
            {...props}
            modalTitle={content && content.modalConfig && content.modalConfig.modalTitle}
            modalId={content && content.modalConfig && content.modalConfig.modalId}
            modalDialog={content && content.modalConfig && content.modalConfig.modalDialog}
            modalBody={content && content.modalConfig && content.modalConfig.modalBody}
            footerElements={content && content.modalConfig && content.modalConfig.footerElements}
            confirmationMessage={'Processed successfully.'}
            confirmationImage={{
              imgLink: 'icon_success.png',
              imgAlt: 'Divisions',
            }}
            elements={[]}
            modelSubmitSuccess={modelSubmitSuccess}
          />
          <Elementor element={uploadElement} {...props} parentSubmit={parentSubmit}>
            {' '}
          </Elementor>
        </div>
      </Suspense>
    </div>
  );
};

export default CensusLoading;
