import React, { useState, useEffect, useMemo } from 'react';
import Elementor from '../../Cells/Form/Elementor';
import { useSelector } from 'react-redux';
import { Styles } from './styles';
import { Image } from '../../Atoms';
import $ from 'jquery';

const Modal = (props) => {
  const {
    confirmationImage,
    confirmationMessage = '',
    elements = [],
    errorMessage = '',
    footerElements = [],
    modalBody = '',
    modalDescription = '',
    modalDialog,
    modalDisclaimer = '',
    modalFooter,
    modalHeader,
    modalId,
    modalTitle = '',
    productSelection,
    editable,
  } = props.modelData || {};
  const {
    onClose = () => {},
    formName = '',
    content,
} = props;

  const { formik = {} } = props;
  const { values = {}, errors = {}, touched = {} } = formik;
  const formikValues = useMemo(() => {
    return values[formName];
  }, [values && values[formName]]);

  const formikErrors = useMemo(() => {
    return errors[formName];
  }, [errors && errors[formName]]);

  const formikTouched = useMemo(() => {
    return touched[formName];
  }, [touched && touched[formName]]);

  let { data: constantsList } = useSelector((storeState) => storeState.entities.constants);
  const onCloseWindow = () => {
    $('#video1').get(0).pause();
    $("#video1").attr("src", $("#video1").values);
    $('#video1').get(0).load();
  };

  return (
    <React.Fragment>
      <Styles />
      <div className="member-container">
        <div className="modal fade" id={modalId} data-backdrop="static">
          <div className={'modal-dialog modal-xl ' + modalDialog} role="document">
            <div className="modal-content">
              <div className={'modal-header ' + modalHeader}>
                <h4 className="modal-title">{modalTitle}</h4>
                {
                /* Delete onClick={onCloseWindow}
                  Because the onClosewindow, should be outside of the component
                  Please take care of it and add the corresponding change, in other way
                  the video won't work
                */
                }
                <button type="button" className="close" data-dismiss="modal" onClick={() => productSelection? onCloseWindow(): onClose(modalId, formName, formik)}>
                  <img
                    src={require(`../../../Assets/Images/icon_close_new.png`).default}
                    alt=""
                    className="closeIcon"
                  />
                </button>
              </div>
              {modalDisclaimer && (
                <div className="col-12 modalDisclaimer">
                  <p className="modalDisclaimerText">{modalDisclaimer}</p>
                </div>
              )}
              {modalDescription && (
                <div className="col-12 modalDescription">
                  <p className="modalDescriptionText">{modalDescription}</p>
                </div>
              )}
              {confirmationMessage && (
                <div className="row">
                  <div className="w-50 mx-auto my-2">
                    <span className="model_confirmation_content">{confirmationMessage}</span>
                  </div>
                </div>
              )}
              {props.modelSubmitSuccess && confirmationImage && (
                <div className={'modal-body scrollbar ' + modalBody}>
                  <div className="row">
                    <div className="w-50 mx-auto">
                      <Image alt={confirmationImage.imgAlt} filename={confirmationImage.imgLink} />
                    </div>
                  </div>
                </div>
              )}
              {errorMessage && (
                <div className="row">
                  <div className="w-46 mx-auto my-2">
                    <span className="model_confirmation_content">{errorMessage}</span>
                  </div>
                </div>
              )}
              {!props.modelSubmitSuccess && (
                <div className={'modal-body scrollbar ' + modalBody}>
                  {elements.map((elementRow) => {
                    return (
                      <div className="row" key={elements.indexOf(elementRow)}>
                        {elementRow?.map((element) => {
                          return (
                            <div
                              key={element.name}
                              className={
                                element.hideElement? 'hideElement':
                                element.placement ?  element.shouldNotBeCol12?`col-6  ${element.placement}`: `col-12  ${element.placement}` : 'col-12 sdf'
                              }
                            >
                              <Elementor
                                key={element.name}
                                element={element}
                                constantsList={constantsList}
                                elementId={`${formName}.${element.name}`}
                                formName={formName}
                                formik={formik}
                              />
                              {
                              formikErrors &&
                              formikErrors [element.name] &&
                              formikTouched &&
                              formikTouched[element.name] ? (
                                <div
                                  className="error-message"
                                  style={{
                                    color:
                                      content &&
                                      content.layout &&
                                      content.layout.errorColor,
                                    fontSize: '0.75rem',
                                  }}
                                >
                                  {formikErrors && formikErrors[element.name]}
                                </div>
                              ) : null}
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              )}
              {Array.isArray(footerElements) && footerElements.length > 0 && (
                <div className={'modal-footer ' + modalFooter}>
                  {footerElements.map((elementRow) => {
                    return (
                      <div className="row" key={footerElements.indexOf(elementRow)}>
                        {elementRow.map((element) => {
                          return (
                            <div
                              key={element.name}
                              className={
                                element.hideElement? 'hideElement':
                                element.placement
                                  ? `col-12 dsfsf ${element.placement}`
                                  : 'col-12 sdf'
                              }
                            >
                              <Elementor
                                key={element.name}
                                element={element}
                                constantsList={constantsList}
                                formName={formName}
                              />
                            </div>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};

export default React.memo(Modal);