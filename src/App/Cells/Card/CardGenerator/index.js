import React, { useState, useEffect } from 'react';
import CardSelector from '../CardSelector/index';
import { onLoadAPI } from '../../../../Store/Slices/Entities/response';

import { APIRequestParallel } from '../../../../Store/Slices/Entities/response/index';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import Modal from '../../../Molecules/Modal';
import * as Yup from 'yup';
import { useFormik } from 'formik';
import * as Validator from '../../../Utils/Validator';
import { getKeyValuePairs } from '../../../Utils/Helper/ValidationHelper';
import { validationConstants } from '../../../../Common/Constants/ValidationConstants';
import { reduxConstants } from '../../../../Common/Constants/index';
import $ from 'jquery';

const CardGenerator = (props) => {
  const {
    showContent = [],
  } = props;

  let loggedUserEntity =
    useSelector((store) => eval(reduxConstants.GetLoggedUserLegalEntity.apiPath)) || {};
  const { content = {} } = props || {};
  const { layout = {} } = props.content || {};

  const [contentData, SetContentData] = useState({
    formData: {},
    steps: {},
    stepsList: {},
    stepKeys: [],
    cardsList: {},
  });
  let buidtemp = '';
  let [eee, SetEee] = useState({});

  useEffect(() => {
    /* use effect to form yupper and other formik name pair */
    const updateEee = () => {
      if (
        content.layout &&
        content.layout.viewType &&
        props.contentData.panelsData &&
        props.contentData.panelsData[content.layout.viewType] &&
        props.contentData.panelsData[content.layout.viewType].cards
      ) {
        props.contentData.panelsData[content.layout.viewType].cards.map((card) => {
          card.elements &&
            card.elements.map((cardElements) => {
              cardElements.cardMembers.map((cardMember) => {
                let curCardElements = [];
                // In cardMember contains subcard elements
                let loopList = ['panelCard', 'blueBox'];
                switch (cardElements.type) {
                  case 'panelCard':
                    cardMember.cardElements.map((element) => {
                      if (element?.panelHeader?.elements) {
                        curCardElements = [...curCardElements, ...element?.panelHeader?.elements];
                      }
                      if (element?.panelBody?.elements) {
                        element.panelBody.elements.map((cardInnerElement) => {
                          if (
                            loopList.indexOf(cardInnerElement.type) != -1 &&
                            cardInnerElement?.cardMember?.cardElements
                          ) {
                            curCardElements = [
                              ...curCardElements,
                              ...cardInnerElement.cardMember.cardElements,
                            ];
                          } else {
                            curCardElements = [...curCardElements, cardInnerElement];
                          }
                        });
                      }
                      if (element?.panelFooter?.elements) {
                        curCardElements = [...curCardElements, ...element?.panelFooter?.elements];
                      }
                    });
                    break;
                  case 'blueBox':
                    cardMember.cardElements.map((element) => {
                      if (element?.panelHeader?.elements) {
                        curCardElements = [...curCardElements, ...element?.panelHeader?.elements];
                      }
                      if (element?.panelBody?.elements) {
                        curCardElements = [...curCardElements, ...element?.panelBody?.elements];
                      }
                      if (element?.panelFooter?.elements) {
                        curCardElements = [...curCardElements, ...element?.panelFooter?.elements];
                      }
                    });
                    break;
                  default:
                    curCardElements = cardMember?.cardElements && cardMember.cardElements;
                }

                let tempVals = {};
                let tempValidations = {};
                let tempYup = {};
                tempVals = getKeyValuePairs([curCardElements])['nameValuePairs'];
                tempValidations = getKeyValuePairs([curCardElements])['nameValidationPairs'];

                for (let indElement in tempValidations) {
                  // loops through the validation type: string, number, date, array
                  for (let validationType in tempValidations[indElement]) {
                    let indYupper = Yup[validationType]();

                    // loops through the validation function: required, min, max, regex
                    for (let indValidation in tempValidations[indElement][validationType]) {
                      indYupper = Validator[validationConstants[validationType]](
                        Yup,
                        indYupper,
                        indValidation,
                        validationType,
                        indElement,
                        tempValidations
                      );
                    }

                    tempYup = {
                      ...tempYup,
                      [indElement]: indYupper,
                    };
                  }
                }

                SetEee((prevEeee) => {
                  let nameValuePairs = { ...prevEeee.nameValuePairs };
                  let nameValidationPairs = { ...prevEeee.nameValidationPairs };
                  let yupper = { ...prevEeee.yupper };

                  nameValuePairs = {
                    ...nameValuePairs,
                    [cardElements.name]: { ...tempVals },
                  };

                  nameValidationPairs = {
                    ...nameValidationPairs,
                    [cardElements.name]: { ...tempValidations },
                  };

                  yupper = {
                    ...yupper,
                    [cardElements.name]: Yup.object().shape({ ...tempYup }),
                  };

                  return {
                    ...prevEeee,
                    nameValuePairs: { ...nameValuePairs },
                    nameValidationPairs: { ...nameValidationPairs },
                    yupper: { ...yupper },
                  };
                });
              });
              //  cardsValidation = { ...cardsValidation, [cardElements.name]: {} };
            });
        });
      }
    };

    const eeeUpate = async () => {
      await updateEee();
    };
    eeeUpate();
  }, [props.contentData]);
  let [result, setResult] = useState({});
  const dispatch = useDispatch();
  useEffect(() => {
    /* use effect to get forms which contains element properties */
    setResult(props.result);
  }, [props.result]);

  const dataEmployments = useSelector(
    (storeState) => storeState?.auth?.loggedUserEntity?.data?.personDetails?._Result
  );

  if (dataEmployments?.length > 0) {
    buidtemp = dataEmployments[dataEmployments?.length - 1]?.bUID;
  }

  const personBuid = useSelector(
    (storeState) => storeState?.auth?.loggedUserEntity?.data?.person?.bUID
  );

  const legalEntityBuid = useSelector(
    (storeState) =>
      storeState?.auth?.loggedUserEntity?.data?.personDetails?._Result[0]?.legalEntity?.identifier
        ?.bUID
    // (storeState) => storeState?.auth?.loggedUserEntity?.data?.person?.personDetails?._Result[2]
  );

  const contractBuid = useSelector(
    (storeState) =>
      storeState?.entities?.response?.onLoadResponseList?.SearchGBPForLegalEntity?._Result[0]?.contract?.buid
        ?.bUID
    // (storeState) => storeState?.auth?.loggedUserEntity?.data?.person?.personDetails?._Result[2]
  );


  useEffect(() => {
    /* useEffect to decide whether add button has to display or not*/
    const callAPI = async () => {
      if (
        props.content &&
        props.content.layout &&
        props.content.layout.onLoadApiCall &&
        props.content.layout.viewType &&
        Object.keys(loggedUserEntity).length > 0
      ) {
        let onLoadCalls = props.content.layout.onLoadApiCall;
        let data = await dispatch(
          APIRequestParallel(
            onLoadCalls,

            {
              additionalInformation: {
                employeebuid: buidtemp,
                personBuid: personBuid,
                legalEntityBuid: legalEntityBuid,
                contractBuid:contractBuid
              },
            },
            { loggedUserEntity }
          )
        );
        if (data) {
          const { setResult = () => {} } = props;
          let directObject = {};
          onLoadCalls.forEach((apiCalls) => {
            let { objectName } = apiCalls.apiconfig || {};
            let curObj = { [objectName]: data[objectName] };
            directObject = { ...directObject, ...curObj };
            setResult(directObject);
          });
        }
      }
    };

    callAPI();
  }, [props.content, loggedUserEntity]);

  let formik = {};

  const newFormik = useFormik({
    //function to make the submit call based on teh form kind
    enableReinitialize: true,
    validationDisabled: true,
    initialValues: { ...eee.nameValuePairs },
    validationSchema: Yup.object(eee.yupper),
    onSubmit: (values) => {
      return new Promise((res) => res);
    },
  });
  if (!props.formik) {
    formik = newFormik;
  } else {
    formik = props.formik;
  }
//commented px-md-5 fo fix alignment in MFA screen
  return (
    <div className={`${layout.formType === 'searchForm' ? 'searchContainer' : 'container-fluid'}`}>
      {
        <div className="row">
         {/* <div className={`col-sm-9 col-md-12  stepFormWrapper px-md-5  col-lg-12 py-4`}> */}
          <div className={`col-sm-9 col-md-12  stepFormWrapper col-lg-12 py-4 px-md-0`}>
            <>
              {props.content &&
                props.content.layout &&
                props.content.layout.modals &&
                props.content.layout.modals.map((modal, index) => {
                  return (
                    <Modal {...props} key={index} parentAction={() => {}} modelData={modal}>
                      {' '}
                    </Modal>
                  );
                })}
            </>
            <div className={`${props.cardBorder || ''}`}>
              {content.layout &&
                content.layout.viewType &&
                props.contentData.panelsData &&
                props.contentData.panelsData[content.layout.viewType] &&
                props.contentData.panelsData[content.layout.viewType].cards &&
                props.contentData.panelsData[content.layout.viewType].multipleColoumsCard && (
                  <div className="row">
                    {props.contentData.panelsData[content.layout.viewType].cards.map(
                      (cardCol, index, innerIndex) => {
                        return (
                          <div className={cardCol?.coloumConfig?.className}>
                            {cardCol.elements.map((element, innerIndex) => {
                              return (
                                <CardSelector
                                  {...props}
                                  key={`${index} element ${innerIndex}`}
                                  element={element}
                                  result={result}
                                  formik={formik}
                                />
                              );
                            })}
                          </div>
                        );
                      }
                    )}
                  </div>
                )}

              {content &&
                content.layout &&
                content.layout.viewType &&
                props.contentData.panelsData &&
                props.contentData.panelsData[content.layout.viewType] &&
                props.contentData.panelsData[content.layout.viewType].cards &&
                !props.contentData.panelsData[content.layout.viewType].multipleColoumsCard &&
                props.contentData.panelsData[content.layout.viewType].cards.length > 0 &&
                props.contentData.panelsData[content.layout.viewType].cards.map(
                  (element, index, innerIndex) => {
                    const className = (element && element.config && element.config.className) || "";
                    return (
                      <div className={className}>
                      <CardSelector
                        {...props}
                        key={`${index} element ${innerIndex}`}
                        element={element}
                        result={result}
                        formik={formik}
                        showContent={showContent}
                      /></div>
                    );
                  }
                )}
            </div>
          </div>
        </div>
      }{' '}
    </div>
  );
};
CardGenerator.propTypes = {};

export default CardGenerator;
