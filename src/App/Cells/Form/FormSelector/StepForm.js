import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Button, Linker } from '../../../Atoms';
import Modal from '../../../Molecules/Modal/index';
import { onNextAPI } from '../../../../Store/Slices/Entities/response';
import {
  APIRequestParallel,
  APIRequestSequential,
} from '../../../../Store/Slices/Entities/response/index';
import SearchForm from './SearchForm';
import EnrollAnEmployee from '../../../Layout/Employer/EnrollAnEmployee';
import EnrollAnEmployeeSearch from '../../../Layout/Employer/EnrollAnEmployeeSearch';
import SelectDivision from '../../../Layout/Employer/SelectDivision';
import { reduxConstants } from '../../../../Common/Constants/index';
import { isEmpty } from 'lodash';
import $ from 'jquery';
import { useHistory } from 'react-router-dom';
import { SHOW_ALERT, LOCK_CONTINUE_BUTTON } from '../../../../Store/Slices/RegisterationError';
import { CURRENT_STEP,STEP_KEYS } from '../../../../Store/Slices/StepForm';

import { GET_DATA} from '../../../../Store/Slices/StepForm';
function StepForm(props) {

 

  /** Created to render Back To Login link for mobile device, it is hidden in registeration screen */
  let isUserInfo = props.content.isUserInfo;
  let isRegisteration = props.content.isRegisteration;
  let lifeEventModal = props.content.modalName || ''
  let lifeEventModalPopup = props.content.modalPopUp || false
  let lifeEvent = props.content.lifeEvent;
  let isUserID = props.content.isUserID;
  let isPassword = props.content.isPassword;
  let hasSpecialXPadding = props?.content?.forms?.CoverageSelection?.hasSpecialXPadding;
  let specialXPadding = props?.content?.forms?.CoverageSelection?.specialXPadding;

  
  // console.log(props.content)
  const history = useHistory();
  let loggedUserEntity =
    useSelector((store) => eval(reduxConstants.GetLoggedUserLegalEntity.apiPath)) || {};
    const { registerationError } = useSelector((storeState) => storeState);

  const errorMax = registerationError.employeeBadRequestCounts ===1;

  const { contentData, handleSubmit, currentStep, formik } = props;
  const { formData, goForward, goBack, cancel, steps, stepKeys } = contentData;

  const dispatch = useDispatch();
 
  const customizeBackBtnWidth = props.content.customizeBackBtnWidth;
  const customizeContinueBtnWidth = props.content.customizeContinueBtnWidth;
  const radioSelectedValue = useSelector((storeState) => storeState?.employeeProfile?.radioSelectedValue);
  const { formValues } = useSelector((storeState) => storeState.entities.response);


  // if(props.currentForm == "CoverageSelection"){
  //   dispatch(GET_DATA({ productData: contentData }));
  
  // }
  
  function handleCancel() {
    cancel(props.content.layout.cancelRedirect);
  }

  function handleBack() {
    cancel(props.content.layout.backRedirect);
  }
  function handleRegisterationBack() {
    goBack(props.content.layout.backRedirect);

    console.log('should go back')
  }
  let {  disableProductSelection } = useSelector(
    (storeState) => storeState.disableButton
  );

  let {  hideFormButtons } = useSelector(
    (storeState) => storeState.stepForm
  );

  let { hideContinueBtn, hideBackBtn } = useSelector(
    (storeState) => storeState.stepForm
  );



  function innerFormElement(currentStep) {
    let path = props.content.forms[stepKeys[currentStep]].path;
    switch (path) {
      case 'EnrollAnEmployee':
        return <EnrollAnEmployee {...props} parentForm={'EmployeeAdd'} innerForm={true} />;
      case 'EnrollAnEmployeeSearch':
        return <EnrollAnEmployeeSearch {...props} parentForm={'EmployeeSearch'} innerForm={true} />;
      case 'SelectDivision':
        return <SelectDivision {...props} parentForm={'SelectDivision '} innerForm={true} />;
      default:
        return null;
    }
  }
  const currentForm = stepKeys[currentStep];
  const hasErrors = !isEmpty(formik.errors[currentForm]);
  const handleLifeEvent = () => {
    $('#userConfirmation').modal('show');
    console.log('modal should popup');
  };
  let showFormButton = props?.formik?.values[stepKeys[currentStep]]?.hideOptions
  let showFormButton1 = props?.formik?.values[stepKeys[currentStep]]?.hideOptions1
  let showBackButton = props?.formik?.values[stepKeys[currentStep]]?.continueProductButton

  let height = isPassword || isUserID || isRegisteration || lifeEvent ? '60vh' : '';
  //Dispatching the current step to store
// stepKeys[currentStep]

dispatch(CURRENT_STEP({ currentStep: currentForm }));
dispatch(STEP_KEYS({ stepKeys: stepKeys }));

  /** customize screen hight to 65vh if form for Registeration, reset password, or retrieve userID, Nisreen 2022 */
  //let heightt = isPassword || isUserID || isRegisteration ? '60vh' : '';
  return (
    <React.Fragment>
      <div className="row" style={{ minHeight: height }}>
        {/* /* Add below if needed */ }
      <div className={!hasSpecialXPadding ? "col-12 px-0" : ` col-12 ${specialXPadding}`}>
      {/* <div className= "col-12 px-0 " > */}

        {/* <div className="col-12 "> */}
          {(props.content.forms[stepKeys[currentStep]] &&
            props.content.forms[stepKeys[currentStep]].innerForm &&
            innerFormElement(currentStep)) ||
            (props.content.forms[stepKeys[currentStep]] &&
              props.content.forms[stepKeys[currentStep]].searchForm && (
                <SearchForm {...props} innerLayout={true}>
                  {' '}
                </SearchForm>
              )) ||
            (steps[stepKeys[currentStep]] && steps[stepKeys[currentStep]][0])}
            
        </div>
      </div>
      {steps[stepKeys[currentStep]] && (
        <div className={
          isPassword ? "row topPadding mt-auto mb-1 pt-auto text-left stepBtnWrap px-lg-2 pl-xl-3 pr-xl-0 mr-lg-0 px-xl-0 mr-xl-1 " :
            isUserID ? "row topPadding mt-auto mb-1 pt-auto text-left stepBtnWrap px-lg-2 pl-xl-3 pr-xl-0 mr-lg-0 px-xl-0 mr-xl-1 " :
              isRegisteration ? "row topPadding mt-4 text-left stepBtnWrap px-lg-2 pl-xl-3 pl-md-0 pr-xl-2 mr-lg-0 px-xl-0  pr-md-3 mr-xl-1  justify-content-between px-4 " :
                lifeEvent ? "row topPadding my-4 text-center stepBtnWrap px-lg-2 px-xl-3 mx-0 mx-md-5 mx-lg-3 pr-md-2 " :
                  "row my-4 text-center stepBtnWrap px-lg-2 px-xl-0"
        }>
          {/* <div className='col-md-3 ml-1 align-self-center d-none d-sm-block'></div> */}
          {/** render step buttons and hide Back To login link for Mobile view */}
          {!isUserID && !isPassword && !isRegisteration && <div className="col-12 col-lg-3 col-md-4 py-2 align-self-center d-none d-sm-block">
            {props.content?.layout?.bottomLink && (
              <Linker to={props.content?.layout?.bottomLink?.url}>
                {props.content?.layout?.bottomLink?.text}
              </Linker>
            )}
          </div>}
          {/** render step buttons and show Back To login link for Mobile view - Nisreen */}
          {/* {(isUserInfo || isRegisteration) && !showFormButton && <div  */}
          {isRegisteration && !showFormButton && <div
            className="col-12 col-lg-auto col-xl-3 col-md-auto py-2 align-self-center d-sm-block px-xl-0 px-md-4 ml-xl-3 ml-lg-0 ml-md-2  px-2  pr-xl-5 pr-0 pl-md-3 pl-2 ml-md-3 mr-md-auto  ">
            {/* // className= "col-12 col-lg-auto col-xl-3 col-md-auto py-2 align-self-center d-sm-block px-xl-0 px-md-4 ml-xl-2 ml-lg-0 ml-md-0  px-2  pr-xl-5 pr-0 pl-md-4 pl-3 ml-3 ">  */}
            {props.content?.layout?.bottomLink && (
              <Linker to={props.content?.layout?.bottomLink?.url}>
                {props.content?.layout?.bottomLink?.text}
              </Linker>
            )}
          </div>}
          {/** render step buttons and show Back To login link for Mobile view - Nisreen */}
          {isUserID && !showFormButton && <div
                      // need fix className="col-12 col-lg-auto col-xl-3 col-md-auto py-2 align-self-center d-sm-block px-xl-0 px-md-4  ml-lg-0 ml-md-2  px-2  pr-xl-5 pr-0 pl-md-3 pl-3 ml-xl-3 ml-3 mr-md-0   ">
           className="col-12 col-lg-auto col-xl-3 col-md-auto py-2 align-self-center d-sm-block px-xl-0 px-md-4  ml-lg-0 ml-md-2  px-2  pr-xl-5 pr-0 pl-md-3 pl-3 ml-xl-3 ml-4 mr-lg-auto mr-md-0    ">

          {/* //  className="col-12 col-lg-auto col-xl-3 col-md-auto py-2 align-self-center d-sm-block px-xl-0 px-md-4  ml-lg-0 ml-md-2  px-2  pr-xl-5 pr-0 pl-md-3 pl-3 ml-xl-3 ml-3 mr-md-auto   "> */}
            {props.content?.layout?.bottomLink && (
              <Linker to={props.content?.layout?.bottomLink?.url}>
                {props.content?.layout?.bottomLink?.text}
              </Linker>
            )}
          </div>}
          {isPassword && !showFormButton && <div
            className="col-12 col-lg-auto col-xl-3 col-md-auto py-2 align-self-center d-sm-block px-xl-0 px-md-4  ml-lg-0 ml-md-2  px-2  pr-xl-5 pr-0 pl-md-3 pl-3 ml-xl-3 ml-3 mr-md-auto   ">
            {props.content?.layout?.bottomLink && (
              <Linker to={props.content?.layout?.bottomLink?.url}>
                {props.content?.layout?.bottomLink?.text}
              </Linker>
            )}
          </div>}
          {/**need to remove */}
          {/* {isRegisteration && <div 
          className= "col-12 col-lg-4 col-xl-3 col-md-4 py-2 px-md-0 ml-md-2 ml-lg-2 ml-xl-3 align-self-center  d-sm-block "> 

            {props.content?.layout?.bottomLink && (
              <Linker to={props.content?.layout?.bottomLink?.url}>
                {props.content?.layout?.bottomLink?.text}
              </Linker>
            )}
          </div>} */}
          {/* <div className="col-sm-12 col-md-3  col-lg-3 col-xl-2 py-2"></div> */}

      
          {(!showFormButton ) && <div
            className={` ${props.content?.layout?.stepButtonClasses?.goBack ||
              `col-12 offset-lg-3 col-lg-2 col-md-4 py-2 `
              }`}
          >
            {/* commmented below condition to show the back button for employee profile screen */}
            {/* {!props.isFirst && ( */}
            {/* <Button className="w-100" outline onClick={() => goBack(props.skipSteps)}></Button> */}
            {/* Added handleback to navigate*/}
            {(!props.isFirst || (props?.content?.layout?.showBackButton) ) && (
              <Button
                isRegisteration={props.content.isRegisteration}
                backButton={true}
                className="w-100"
                hidden= {hideBackBtn}
                outline
                backBtnWidth={customizeBackBtnWidth}
                onClick={() => props.content.layout.backRedirect ? handleBack() : goBack(props.skipSteps)}>
                {/* // onClick={() => props.content.layout.backRedirect? handleBack():
              // !props.content.isRegisteration ? goBack(props.skipSteps) :
              // handleRegisterationBack() */}



                {props.content.layout.stepButtonLabels && props.content.layout.stepButtonLabels.goBack
                  ? props.content.layout.stepButtonLabels.goBack
                  : 'Go Back'}
              </Button>
            )}
          </div>}
          <div
            className={` ${props.content?.layout?.stepButtonClasses?.cancel ||
              ` col-sm-12 offset-md-3 col-md-3 offset-lg-3 col-lg-3 offset-xl-6 col-xl-2 py-2 `
              }`}
          >
            {/* <Button className="w-100" rounded onClick={() => handleCancel()} outline> */}
            <Button className="w-100" backBtnWidth={customizeBackBtnWidth}
              onClick={() => handleCancel()} outline>
              {props.content.layout.stepButtonLabels && props.content.layout.stepButtonLabels.cancel
                ? props.content.layout.stepButtonLabels.cancel
                : 'Cancel'}
            </Button>
          </div>
          <div
            className={` ${props.content?.layout?.stepButtonClasses?.next || `col-12 col-md-3 col-lg-2 py-2`
              }`}
          >
            {/* {(!props.isLast )&& ( */}

           
            {(!showFormButton || showFormButton1)&&
              <Button
                name={isRegisteration ? 'registerationBtn' : 'continueBtn'}
                modalName={lifeEventModal}
                modalPopUp={lifeEventModalPopup}
                disabled={(props.currentForm =="ProductSelection") ? disableProductSelection : hasErrors }
                hidden= {hideContinueBtn}
                className="w-100"
                type={props.isLast ? 'submit' : 'button'}
                continueBtnWidth={customizeContinueBtnWidth}
                continueBtnSpecial={isUserID || isPassword || isRegisteration}
                onClick={(e) => {
                  e.preventDefault();
                  lifeEvent && handleLifeEvent() 
                  if (props.isLast) {
             
                    if (props.finalSubmitValue) {
                      formik.setValues({
                        ...formik.values,
                        [stepKeys[currentStep]]: {
                          ...formik.values[stepKeys[currentStep]],
                          ...props.finalSubmitValue,
                        }
                      })
                    }
                    if (props.additionalFormikValue && props.finalSubmitValue) {
                      formik.setValues({
                        ...formik.values,
                        [stepKeys[currentStep]]: {
                          ...formik.values[stepKeys[currentStep]],
                          ...props.finalSubmitValue,
                        },
                        additionalValues: props.additionalFormikValue,
                      });
                    }
                    handleSubmit(stepKeys[currentStep], formData);
                  } else if (
                    stepKeys[currentStep] &&
                    props.content &&
                    props.content.forms &&
                    props.content.forms
                  ) {
                    // dispatch(GET_DATA({ data: props }));
                  
                    if (
                      props.content.forms[stepKeys[currentStep]] &&
                      (props.content.forms[stepKeys[currentStep]].onNextApiCall ||
                        props.content.forms[stepKeys[currentStep]].onNextApiCallSeq)
                    ) {
                      let onNextCalls = props.content.forms[stepKeys[currentStep]].onNextApiCall;
                      let values = formik.values;
                      if (props.additionalFormikValue) {
                        values = { ...values, ...{ additionalValues: props.additionalFormikValue } };
                      }
                      if (onNextCalls) {
                        let callAPIRequestParallel = async () => {
                          let data = await dispatch(
                            APIRequestParallel(onNextCalls, { values, loggedUserEntity })
                          );
                          if (data) {
                            let goNext =
                              props.skipAction && props.skipAction(stepKeys[currentStep], data);
                            !goNext &&
                              goForward(
                                stepKeys[currentStep],
                                props.content,
                                formik.dirty,
                                formik.errors,
                                formik.setTouched,
                                formik.touched,
                                formValues,
                                props.skipSteps
                              );
                          }
                        };
                        callAPIRequestParallel();
                      } else {
                        let onNextAPISeq =
                          props.content.forms[stepKeys[currentStep]].onNextApiCallSeq;
                        let callAPIRequestSequential = async () => {
                          let data = await dispatch(
                            APIRequestSequential(onNextAPISeq, { values, loggedUserEntity })
                          );
                          if (data) {
                            let goNext =
                              props.skipAction && props.skipAction(stepKeys[currentStep], data);
                            !goNext &&
                              goForward(
                                stepKeys[currentStep],
                                props.content,
                                formik.dirty,
                                formik.errors,
                                formik.setTouched,
                                formik.touched,
                                formValues,
                                props.skipSteps
                              );
                          }
                        };
                        callAPIRequestSequential();
                      }
                    } else {
                   
                      let goNext = props.skipAction && props.skipAction(stepKeys[currentStep], {});
                      !goNext &&
                        goForward(
                          stepKeys[currentStep],
                          props.content,
                          formik.dirty,
                          formik.errors,
                          formik.setTouched,
                          formik.touched,
                          formValues,
                          props.skipSteps
                        );
                    }
                  }
                }
              }
              >
                  {props.isLast
                  ? props.content.layout.stepButtonLabels &&
                    props.content.layout.stepButtonLabels.submit
                    ? props.content.layout.stepButtonLabels.submit
                    : 'Submit'
                  : props.content.layout.stepButtonLabels &&
                    props.content.layout.stepButtonLabels.next
                    ? props.content.layout.stepButtonLabels.next
                    : 'Next'}
              </Button>}
            {/* )}   */}
          </div>
        </div>
      )}
      {/* <div>
        Step {currentStep + 1} of {stepKeys.length}
      </div> */}

      {props.showErrorModel &&
        props.errorModelElements &&
        props.errorModelElements.length > 0 &&
        props.errorModelElements[0] &&
        props.errorModelElements[0].length > 0 ? (
        <Modal
          {...props}
          modelSubmitSuccess={false}
          modelData={{
            elements: props.errorModelElements,
            modalId: `errorModal`,
            modalBody: `mt-4`,
            modalTitle:
              (props.content && props.content.layout && props.content.layout.errorModelName) ||
              `Error Messages`,
          }}
        >
          {' '}
        </Modal>
      ) : null}
    </React.Fragment>
  );
}

export default StepForm;