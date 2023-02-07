import React, { useEffect, useState } from 'react';
import './styles.css';
import Icon from '../Icon';
import { useSelector, useDispatch } from 'react-redux';
import SectionHeader from '../../Molecules/SectionHeader';
import {
  SET_ACTIVE,
  SET_FIRST_ACTIVE,
  SET_INSURED_INFO,
  UPDATE_ANSWERED_QUESTIONS,
  UPDATE_ANSWERES,
  SET_INSURED_INFO_THEFT,
  SET_INSURED_INFO_TRAVEL,
  SET_INSURED_INFO_FIRST_OPTION,
  SET_INSURED_INFO_SECOND_OPTION,
  SET_INSURED_INFO_THIRD_OPTION,
  SET_INSURED_INFO_LEGAL_COVERAGE,
  SET_INSURED_INFO_CRITICAL_ILLNESS,
} from '../../../Store/Slices/InsuredInfo';
import { RADIO_YES_SELECTED } from '../../../Store/Slices/RegisterationError';
import StrengthMeter from '../../Utils/Helper/StrengthMeter';
import RadioButtonGroup from '../RadioButtonGroup';
import Elementor from '../../Cells/Form/Elementor';
import $ from 'jquery';
import toast, { Toaster } from 'react-hot-toast';

const DependentCollapse = (props) => {
  const {
    disableAnswersRadioStatus = false,
    disableAll = null,
    eligibilityMessages = [],
    showedError = null,
  } = useSelector((storeState) => storeState.insuredInfo);
  const dispatch = useDispatch();
  const error = () =>
    toast.error('Sorry, dependent has no questions!', {
      position: 'top-left',
    });

  const [answerBarStyle, setAnswerBarStyle] = useState({});
  const strengthMeter = new StrengthMeter();

  const {
    name,
    id,
    value,
    questions,
    dependentInfo,
    dependents,
    accidentCoverageDependents,
    hideElement,
    currentStep,
    accidentCoverageDependentsFirstOption,
    accidentCoverageDependentsSecondOption,
    accidentCoverageDependentsThirdOption,
    scenarios,
    ...rest
  } = props;
  console.log(accidentCoverageDependentsFirstOption);
  const { currentLanguage } = useSelector((storeState) => storeState.language);
  const {
    //DependentInformation,
    selectedAnswer,
    selectedIndex,
    selectedQuestionId,
    inputId,
    selectedoptionId,
    active,
    waiveInsureCoverage,
    questionsAnsweredForAll,
    currentScenario,
    CoverageSelection = [],
    IdTheft = [],
    Travel=[],
    firstOption = [],
    secondOption = [],
    thirdOption = [],
    LegalCoverage =[],
    CriticalIllness =[],
  } = useSelector((storeState) => storeState.insuredInfo);

  const [current, setCurrent] = useState({ index: null, showByDefault: true });

  const content = require(`./Content/${currentLanguage}.json`);
  const { layout } = content || {};
  console.log(dependents);
  let test = false;
  if (CoverageSelection.length === 0) {
    test = true;
  }
  useEffect(() => {
    if (props.currentForm === 'CoverageSelection') {
      if (accidentCoverageDependents && CoverageSelection.length === 0) {
        dispatch(SET_INSURED_INFO({ currentStep: currentStep, data: accidentCoverageDependents }));
      }
      if (accidentCoverageDependentsFirstOption) {
        dispatch(
          SET_INSURED_INFO_FIRST_OPTION({
            currentStep: currentStep,
            data: accidentCoverageDependentsFirstOption,
          })
        );
      }
      if (accidentCoverageDependentsSecondOption) {
        dispatch(
          SET_INSURED_INFO_SECOND_OPTION({
            currentStep: currentStep,
            data: accidentCoverageDependentsSecondOption,
          })
        );
      }
      if (accidentCoverageDependentsThirdOption) {
        dispatch(
          SET_INSURED_INFO_THIRD_OPTION({
            currentStep: currentStep,
            data: accidentCoverageDependentsThirdOption,
          })
        );
      }
    }
  }, [props.currentForm]);

  useEffect(() => {
    if (props.currentForm === 'IdTheft') {
      if (dependents && IdTheft.length === 0) {
        dispatch(SET_INSURED_INFO_THEFT({ currentStep: currentStep, data: dependents }));
      }
    }
    else if (props.currentForm === 'Travel') {
      if (dependents && Travel.length === 0) {
        dispatch(SET_INSURED_INFO_TRAVEL({ currentStep: currentStep, data: dependents }));
      }
    }

    else  if (props.currentForm === 'LegalCoverage') {
      if (dependents && LegalCoverage.length === 0) {
        dispatch(SET_INSURED_INFO_LEGAL_COVERAGE({ currentStep: currentStep, data: dependents }));
      }
    }
    else  if (props.currentForm === 'CriticalIllness') {
      if (dependents && CriticalIllness.length === 0) {
        dispatch(SET_INSURED_INFO_CRITICAL_ILLNESS({ currentStep: currentStep, data: dependents }));
      }
    }
  }, [props.currentForm]);

  let DependentInformation;
  if (props.currentForm === 'CoverageSelection') {
    DependentInformation =
      currentScenario === 'cFirst'
        ? firstOption
        : currentScenario === 'cSecond'
        ? secondOption
        : currentScenario === 'cThird'
        ? thirdOption
        : CoverageSelection;
  } else if (props.currentForm === 'IdTheft') DependentInformation = IdTheft;
  else if (props.currentForm === 'LegalCoverage') DependentInformation = LegalCoverage;
  else if (props.currentForm === 'Travel') DependentInformation = Travel;
  else if (props.currentForm === 'CriticalIllness') DependentInformation = CriticalIllness;
  else DependentInformation = null;

  useEffect(() => {
    setCurrent({ index: null, showByDefault: true });
  }, [active]);

  useEffect(() => {
    dispatch(SET_FIRST_ACTIVE());
  }, []);

  let downArrowSrc;
  let upArrowSrc;
  let additionalClasses = hideElement ? 'hideElement' : ``;
  let notEligible = false;
  return (
    <>
      <div>
        <Toaster />
      </div>
      {/* <div className=" mr-4 " disabled={disableInsuredWaive}> */}
      <div className={additionalClasses ? additionalClasses : 'col-12'}>
        <div className="row   ">
          <div
            className="    col-12 mx-0 mx-xl-0 ml-md-0 mr-md-0 px-xl-0 px-2 px-md-3 pr-2 insured-accordion"
            id="insured-accordion"
          >
            <div className=" ">
              <div class="row " id="accordionExample">
                <>
                  <div class="col-12  px-xl-4 px-lg-3 pl-md-0  pr-md-3 ">
                    {scenarios && (
                      <div>
                        <Elementor
                          key={scenarios.id}
                          id={scenarios.id}
                          name={scenarios.name}
                          purpose="temporary"
                          element={scenarios}
                        />
                      </div>
                    )}
                    <div class=" px-0 " id="">
                      {DependentInformation
                        ? DependentInformation.map((dependent, index) => {
                            notEligible = dependent.eligibleForCoverage === false;

                            let customJustify = notEligible ? 'space-between' : '';
                            let id = dependent.dependentId;
                            let filenameDown = dependent.filenameDown;
                            let filenameUp = dependent.filenameUp;
                            let test = [];
                            let testAnswers = [];
                            let ltempLen = DependentInformation.filter(
                              (arr) => arr.questionsAnswers
                            );
                            if (ltempLen.length > 0)
                              for (let i = 0; i < ltempLen.length; i++)
                                test[i] = selectedoptionId.filter(
                                  (arr) => arr.slice(0, 1) === String(i)
                                );
                            for (let i = 0; i < ltempLen.length; i++)
                              testAnswers[i] = selectedoptionId.filter(
                                (arr) => arr.slice(0, 1) === String(i) && arr.includes('No')
                              );

                            try {
                              downArrowSrc =
                                require(`../../../Assets/Images/${filenameDown}`).default;
                            } catch (e) {
                              downArrowSrc = '';
                            }
                            try {
                              upArrowSrc = require(`../../../Assets/Images/${filenameUp}`).default;
                            } catch (e) {
                              upArrowSrc = '';
                            }
                            return (
                              <>
                                <div
                                  className={
                                    dependent.eligibleForCoverage !== false
                                      ? dependent.questionsAnswers
                                        ? 'card card-body py-2 pb-1 my-3 px-md-2 px-0 '
                                        : 'card card-body py-2 pb-1 my-3 px-2 '
                                      : 'card card-body py-2 pb-1 my-3 px-2 '
                                  }
                                  style={dependent.style}
                                >
                                  <div
                                    className="row pl-xl-3 pl-md-3 pl-3 pr-xl-0 pr-lg-0 mr-xl-0 mr-lg-0 mr-md-0"
                                    style={{
                                      justifyContent: 'space-between',
                                      alignItems: 'center',
                                    }}
                                  >
                                    <div
                                      className={
                                        dependent.eligibleForCoverage !== false &&
                                        dependent.questionsAnswers?.length > 0 && currentScenario !== 'cThird'  && currentScenario !== 'cDefault'
                                          ? 'col-xl-10 col-md-8 col-7 pr-xl-0'
                                          : id === 2 && currentScenario === 'cThird'
                                          ? 'col-xl-12  col-12 px-xl-3 px-lg-3 px-md-3 px-2 '
                                          : id  !== 2 && (currentScenario === 'cThird'  ) &&

                                          (eligibilityMessages[id]?.length && eligibilityMessages[id].length!== 0)?
                                          'col-xl-12 col-md-12 col-12 px-xl-3 px-lg-3 px-md-3 px-2   '
                                          :
                                          (eligibilityMessages[id]?.length && eligibilityMessages[id].length> 0)?
                                          'col-xl-12 col-md-12 col-7 px-xl-3 px-lg-3 px-md-3 px-2 titleClass' :
                                          currentScenario !== 'cSecond' ? 
                                          'col-xl-10 col-md-12 col-7 px-xl-3 px-lg-3 px-md-3 px-2  ' 
                                          :'col-xl-12 col-md-12 col-12 px-xl-3 px-lg-3 px-md-3 px-2 ' 
                                      }
                                     
                                    >
                                    
                                      <div
                                        className="row "
                                        style={{ justifyContent: 'space-between' }}
                                      >
                                        <div
                                          className={
                                            dependent.eligibleForCoverage !== false //&&
                                              ? currentScenario !== 'cSecond' ?
                                                'col-xl-6 col-md-6 col-12 px-md-3 pr-0 ' :
                                                 id ===2 ?

                                                  'col-xl-6 col-md-6 col-6 px-md-3 pr-0 ':
                                                  'col-xl-6 col-md-6 col-12 px-md-3 pr-0 ':
                                               'col-xl-6 col-md-6 col-6 px-md-3 pr-0'
                                          }
                                        >
                                          <div className="row ">
                                            <div
                                              className=" col-auto mr-xl-0 mr-md-1 mr-2 mb-0 pr-0 ml-0 card-title   "
                                              aria-labelledby={id}
                                            >
                                              {dependent.questionsAnswers &&
                                                dependent.questionsAnswers.length > 0 && (
                                                  <div>
                                                    <img
                                                      purpose="arrow"
                                                      style={
                                                        dependent.questionsAnswers
                                                          ? { cursor: 'pointer' }
                                                          : {}
                                                      }
                                                      src={
                                                        active[index] ||
                                                        (current.showByDefault && !active.length)
                                                          ? upArrowSrc
                                                          : downArrowSrc
                                                      }
                                                      alt="notFound"
                                                      onClick={() => {
                                                        if (dependent.questionsAnswers)
                                                          dispatch(
                                                            SET_ACTIVE({
                                                              index: index,
                                                              showByDefault: false,
                                                            })
                                                          );
                                                        else error();
                                                      }}
                                                    />
                                                  </div>
                                                )}
                                            </div>
                                            <div
                                              className={
                                                id === 3 ?
                                                "  col-xl-7 col-lg-6 col-md-8 col-12 px-xl-3 px-md-1 px-4 panel-title titleClass" :
                                                "  col-xl-7 col-lg-6 col-md-9 col-10 px-xl-3 px-md-1 px-0 panel-title titleClass"}

                                              data-toggle="collapse"
                                              data-target={`#${id}`}
                                              aria-controls={id} 
                                              id={dependent.id}
                                              style={
                                                dependent.questionsAnswers
                                                  ? { cursor: 'pointer' }
                                                  : 
                                                    {}
                                              }
                                              disabled={
                                                waiveInsureCoverage && dependent.questionsAnswers
                                              }
                                              onClick={() => {
                                                if (dependent.questionsAnswers)
                                                  dispatch(
                                                    SET_ACTIVE({
                                                      index: index,
                                                      showByDefault: false,
                                                    })
                                                  );
                                                else error();
                                              }}
                                            >
                                              <Elementor
                                                key={dependent.name}
                                                element={dependent}

                                                disabled={
                                                
                                                  (currentScenario === 'cSecond' && id ===2) ||
                                                  (eligibilityMessages[id]?.length && eligibilityMessages[id].length!== 0 && currentScenario !== 'cSecond') ||
                                                  ((!currentScenario || currentScenario === 'cThird' )&& 
                                                  eligibilityMessages[0]?.length && 
                                                  eligibilityMessages[0].length!== 0 &&
                                                  currentScenario !== 'cSecond'
                                                  ) 
                                                }
                                                style={
                                                  currentScenario &&
                                                  currentScenario !== 'cDefault' &&
                                                  id === 2
                                                    ? dependent.disabledStyle
                                                    : dependent.style
                                                }
                                                disabledStyle={dependent.disabledStyle}
                                              />
                                            </div>
                                          </div>
                                        </div>
                                      
                                        { ((eligibilityMessages[id] &&
                                                    eligibilityMessages[id].length > 0) ||  currentScenario=== 'cSecond' ||  currentScenario=== 'cThird')&&
                                        <div
                                          className={
                                            !notEligible
                                              ? dependent.questionsAnswers &&
                                                dependent.eligibleForCoverage
                                                ? currentScenario == 'cDefault' || !currentScenario ?
                                                'col-xl-6 col-md-6 col-12 ml-0 mb-0 pl-0 pr-xl-0 pr-md-0 '
                                                :                                                'col-xl-6 col-md-7 col-12 ml-0 mb-0 pl-0 pr-xl-0 pr-md-0 '

                                                : dependent.questionsAnswers?.length > 0 &&
                                                  dependent.eligibleForCoverage
                                                ? 'col-10 ml-0 mb-0 pl-0  card-title offset-3 '
                                                : dependent.questionsAnswers?.length > 0 &&
                                                  !dependent.eligibleForCoverage
                                                ? 'col-xl-6 col-12 ml-0 mb-0 pl-md-0 pl-2  card-title offset-xl-3 offset-md-3 offset-0 1' //here

                                                : currentScenario !== 'cSecond'
                                                ? 'hideElement '
                                                : currentScenario === 'cSecond' && id === 2
                                                ? 'col-xl-6 col-6 ml-0 mb-0 pl-0  card-title offset-xl-3 offset-md-3 offset-0 '
                                                : 'hideElement '
                                              :'col-xl-6 col-md-6 col-6 ml-0 mb-0 pl-md-0 pl-2  card-title offset-xl-3 offset-md-3 offset-0 31'// `col-xl-6 col-md-7 col-6 ml-0 mb-0 pl-0 pr-xl-0 pr-md-0 1 `
                                          }
                                        >
                                          <div
                                            className="row pr-2"
                                            style={{ justifyContent: 'right' }}
                                          >
                                           
                                            <div
                                            old1=" col-xl-12  col-12 col-md-12 pl-xl-0 pr-xl-3 pr-md-1 px-lg-3 pr-xl-0 px-md-1 px-4 panel-title alignClass"
                                              className={ currentScenario &&
                                                currentScenario !== 'cThird' ? 
                                                " col-xl-12  col-12 col-md-12 pl-xl-0 pr-xl-3 pr-md-1 px-lg-3 pr-xl-0 mr-xl-2 px-md-1 px-4 panel-title alignClass" :
                                                " col-xl-12  col-12 col-md-12 pl-xl-0 pr-xl-3 pr-md-1 px-lg-3 pr-xl-0 px-md-1 px-2 panel-title alignClass"
                                              }
                                              style={{ textAlign: 'right' }}
                                            >
                                              {
                                                id === 0 || id === 1 ? (

                                                  !dependent.showAnswerBasedMessage ? (
                                                    eligibilityMessages[id] &&
                                                    eligibilityMessages[id].length > 0 &&
                                                    showedError ? (
                                                      <span style={dependent.reasonForDenyStyle}>
                                                        {dependent.answerBasedMessage}
                                                      </span>
                                                    ) : (
                                                      ''
                                                    )
                                                  ) : !disableAll ? (
                                                    eligibilityMessages[id] &&
                                                    eligibilityMessages[id].length > 0 &&
                                                    showedError ? (
                                                      <span style={dependent.reasonForDenyStyle}>
                                                        {dependent.answerBasedMessage}
                                                      </span>
                                                    ) : (
                                                      ''
                                                    )
                                                  ) : (
                                                    ''
                                                  )
                                                ) : (
                                                  currentScenario &&
                                                  currentScenario !== 'cDefault' && (
                                                    <span style={dependent.reasonForDenyStyle}>
                                                      {dependent.answerBasedMessage}
                                                    </span>
                                                  )
                                                )
                                              }
                                            </div>
                                          </div>
                                        </div>}
                                      </div>
                                    </div>

                                    {
                                     
                                      dependent.eligibleForCoverage !== false &&
                                        dependent.questionsAnswers?.length > 0  &&
                                        dependent.answerBasedMessage &&
                                        (
                                          <div
                                            id={id}
                                            aria-labelledby={id}
                                            className="col-xl-2 col-md-3 col-4 card-title pl-xl-0 pr-xl-4 pr-md-4 pr-5 mr-2 mr-xl-0 mr-md-0 "    
                                            className1="col-xl-2 col-md-3 col-4 card-title pl-xl-0 pr-xl-4 pr-md-4 pr-2 mr-xl-0 mr-md-0  pr-5  "
                                          >
                                            {dependent &&
                                              dependent.questionsAnswers &&
                                              dependent.questionsAnswers.length &&
                                              !disableAll && (
                                                <div className={active[index] ? 'pt-3 ' : ''}>
                                                  <div className="row ">
                                                    <div class=" col-12 offset-md-2 offset-0  pl-xl-0 pr-xl-4 pr-md-4 pr-0 ">
                                                      <div className="row mt-1  ">
                                                        <div
                                                          className1="col-1  mt-2"
                                                          className=" mt-2"
                                                          role="progressbar"
                                                          style={{
                                                            backgroundColor:
                                                              strengthMeter.getAnswerBarColor(
                                                                test[id] && test[id].length,
                                                                content
                                                              ).barColors?.firstBarColor,
                                                            height: layout?.answerBarStyle?.height,
                                                            width: '15%',
                                                          }}
                                                        ></div>
                                                        <div
                                                          className1="col-1   mt-2"
                                                          className=" mt-2"
                                                          role="progressbar"
                                                          style={{
                                                            backgroundColor:
                                                              strengthMeter.getAnswerBarColor(
                                                                test[id] && test[id].length,
                                                                content
                                                              ).barColors?.secondBarColor,
                                                            height: layout?.answerBarStyle?.height,
                                                            width: '15%',
                                                          }}
                                                        ></div>
                                                        <div
                                                          className1="col-1  mt-2"
                                                          className=" mt-2"
                                                          role="progressbar"
                                                          style={{
                                                            backgroundColor:
                                                              strengthMeter.getAnswerBarColor(
                                                                test[id] && test[id].length,
                                                                content
                                                              ).barColors?.thirdBarColor,
                                                            height: layout?.answerBarStyle?.height,
                                                            width: '15%',
                                                          }}
                                                        ></div>
                                                        <div
                                                          className1="col-1   mt-2"
                                                          className=" mt-2"
                                                          role="progressbar"
                                                          style={{
                                                            backgroundColor:
                                                              strengthMeter.getAnswerBarColor(
                                                                test[id] && test[id].length,
                                                                content
                                                              ).barColors?.fourthBarColor,
                                                            height: layout?.answerBarStyle?.height,
                                                            width: '15%',
                                                          }}
                                                        ></div>

                                                        {dependent.questionsAnswers.length > 0 && (
                                                          <div
                                                            className1="col-auto  mr-0 pr-0 ml-auto mt-0 pb-0   "
                                                            className="  mr-0 pr-0 ml-2 mt-0 pb-0   "
                                                            style1={{
                                                              color:
                                                                answerBarStyle?.barColors
                                                                  ?.firstBarColor,
                                                              float: 'right',
                                                              fontSize: '8pt',
                                                              height:
                                                                layout?.answerBarStyle
                                                                  ?.messageHeight,
                                                              paddingLeftNotNeeded: '0.25rem',
                                                            }}
                                                            style={
                                                              dependent?.noOfAnsweredQuestionsStyle
                                                            }
                                                          >
                                                            {test[id].length} of{' '}
                                                            {dependent?.questionsAnswers?.length}
                                                          </div>
                                                        )}
                                                      </div>
                                                    </div>
                                                  </div>
                                                </div>
                                              )}
                                          </div>
                                        )
                                    }
                                  </div>
                                  <div id={id} className="   " aria-labelledby={id}>
                                    <div className="">
                                      {(active[index] ||
                                        (current.showByDefault && !active.length)) &&
                                        dependent.questionsAnswers &&
                                        dependent.eligibleForCoverage !== 'false' &&
                                        dependent.questionsAnswers.map((questionsAnswer) => {
                                          return (
                                            <>
                                              <div className="row px-md-0 pl-2 ">
                                                <div className=" col-auto pr-xl-1 pr-md-1 pr-0 ml-xl-3 ml-md-3 ml-1  ">
                                                  {questionsAnswer.question.id + 1 + '. '}
                                                </div>
                                                <div className="col-xl-8 col-md-8 col-6 pl-xl-1 pl-md-1 pl-0  ">
                                                  <Elementor
                                                    key={questionsAnswer.question.id}
                                                    element={questionsAnswer.question}
                                                  />
                                                </div>
                                                {questionsAnswer.answers ? (
                                                  <div
                                                    className="col-xl-2 col-md-3 col-5 ml-xl-auto ml-md-2 pl-auto pl-md-2 pr-xl-0 pr-md-0 px-xl-0 px-0  "
                                                    style={{ alignItems: 'right' }}
                                                    disabled={eligibilityMessages[id]?.length && eligibilityMessages[id].length!== 0 && (
                                                      (dependent.eligibleForCoverage === false &&  dependent.editAnswers !== true ) ||
                                                      (waiveInsureCoverage && waiveInsureCoverage && dependent.questionsAnswers) ||
                                                      (dependent.disableAnswersRadioStatus &&   currentScenario !== 'cThird') ||
                                                      (disableAnswersRadioStatus &&   currentScenario === 'cThird') )
                                                    
                                                    }
                                                    disabled1={
                                                      waiveInsureCoverage &&
                                                      dependent.questionsAnswers
                                                    }
                                                  >
                                                    <RadioButtonGroup
                                                      id={questionsAnswer.answers.name}
                                                      radioLabel={questionsAnswer.answers.label}
                                                      style={questionsAnswer.answers.style}
                                                      name={questionsAnswer.answers.name}
                                                      value={selectedoptionId}
                                                      inputs={questionsAnswer.answers.inputs}
                                                      isRadio={questionsAnswer.answers.isRadio}
                                                      element={questionsAnswer.answers}
                                                      answerRadio={true}
                                                      isAnswerRadio={true}
                                                      selectedIndex={selectedIndex}
                                                      selectedQuestionId={selectedQuestionId}
                                                      inputId={inputId}
                                                    />
                                                  </div>
                                                ) : (
                                                  ''
                                                )}
                                              </div>
                                              <div className="row ">
                                                {questionsAnswer.devider && (
                                                  <div className="col-12 px-xl-5 px-md-5 ml-xl-0 ml-md-0 ml-3 ">
                                                    <Elementor
                                                      key={questionsAnswer.question.id}
                                                      element={questionsAnswer.devider}
                                                    />
                                                  </div>
                                                )}
                                              </div>
                                            </>
                                          );
                                        })}
                                      {
                                        dependent.eligibleForCoverage === 'false' && (
                                          <>
                                            <div className="row ">
                                              {dependent.eligibleForCoverage}
                                            </div>
                                          </>
                                        )
                                      }
                                    </div>
                                  </div>
                                </div>
                              </>
                            );
                          })
                        : null}
                    </div>
                  </div>
                </>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DependentCollapse;
