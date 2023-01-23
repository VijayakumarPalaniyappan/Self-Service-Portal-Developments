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
} from '../../../Store/Slices/InsuredInfo';
import { RADIO_YES_SELECTED } from '../../../Store/Slices/RegisterationError';
import StrengthMeter from '../../Utils/Helper/StrengthMeter';
import RadioButtonGroup from '../RadioButtonGroup';
import Elementor from '../../Cells/Form/Elementor';
import $ from 'jquery';
import toast, { Toaster } from 'react-hot-toast';

const DependentCollapse = (props) => {
  const dispatch = useDispatch();
  const error = () =>
    toast.error('Sorry, dependent has no questions!', {
      position: 'top-left',
    });

  const [answerBarStyle, setAnswerBarStyle] = useState({});
  const strengthMeter = new StrengthMeter();

  const { name, id, value, questions, dependentInfo, dependents, hideElement, ...rest } = props;

  const { currentLanguage } = useSelector((storeState) => storeState.language);
  const {
    DependentInformation,
    selectedAnswer,
    selectedIndex,
    selectedQuestionId,
    inputId,
    selectedoptionId,
    active,
    waiveInsureCoverage,
    questionsAnsweredForAll,
  } = useSelector((storeState) => storeState.insuredInfo);

  const [current, setCurrent] = useState({ index: null, showByDefault: true });

  const content = require(`./Content/${currentLanguage}.json`);
  const { layout } = content || {};
  useEffect(() => {
    if (props.currentForm === 'CoverageSelection')
      if (dependents)
        //should be replaced by current step form name
        if (dependents) DependentInformation.length ===0  && dispatch(SET_INSURED_INFO(dependents));
        dispatch(SET_INSURED_INFO(dependents));
  }, [props.currentForm]);

  useEffect(() => {
    setCurrent({ index: null, showByDefault: true });
  }, [active]);

  useEffect(() => {
    dispatch(SET_FIRST_ACTIVE());
  }, []);

  let downArrowSrc;
  let upArrowSrc;
  let additionalClasses = hideElement ? 'hideElement' : ``;
 
  return (
    <>
      <div>
        <Toaster />
      </div>
      {/* <div className=" mr-4 " disabled={disableInsuredWaive}> */}
      <div className={additionalClasses ? additionalClasses : 'col-12'}>
        <div className="row   ">
          <div
            className="col-12 mx-0 mx-xl-0 mx-md-0 px-xl-0 pr-md-3 pr-3 insured-accordion"
            id="insured-accordion"
          >
            <div className=" ">
              <div class="row " id="accordionExample">
                <>
                  <div class="col-12  px-0 ">
                    <div class=" px-0 " id="">
                      {DependentInformation
                        ? DependentInformation.map((dependent, index) => {
                            let id = dependent.dependentId;
                            let filenameDown = dependent.filenameDown;
                            let filenameUp = dependent.filenameUp;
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
                                    dependent.questionsAnswers
                                      ? 'card card-body py-0 pb-1 my-3 px-2 '
                                      : 'card card-body py-2 pb-1 my-3 px-2 '
                                  }
                                  style={dependent.style}
                                >
                                  <div
                                    className="row pl-xl-3 pl-md-3 pl-1 "
                                    style={{
                                      justifyContent: 'space-between',
                                      alignItems: 'center',
                                    }}
                                  >
                                    <div className="col-xl-9 col-md-8 col-7 ">
                                      <div className="row ">
                                        <div
                                          className=" col-auto mr-xl-3 mr-md-3 mr-2 mb-0 pr-0 ml-0 card-title   "
                                          aria-labelledby={id}
                                        >
                                          {dependent.questionsAnswers && (
                                            <div>
                                              <img
                                                purpose="arrow"
                                                // className={
                                                //   active[index] ||
                                                //   (current.showByDefault && !active.length)
                                                //     ? 'arrow-img'
                                                //     : ''
                                                // }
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
                                            dependent.questionsAnswers
                                              ? 'col-10 ml-0 mb-0 pl-0  card-title '
                                              : 'col-10 ml-0 mb-0 pl-0  card-title offset-3 '
                                          }
                                        >
                                          <div className="row ">
                                            <div
                                              className=" col-4 panel-title"
                                              data-toggle="collapse"
                                              data-target={`#${id}`}
                                              aria-controls={id} //new
                                              id={dependent.id}
                                              style={
                                                dependent.questionsAnswers
                                                  ? { cursor: 'pointer' }
                                                  : {}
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
                                              <Elementor key={dependent.name} element={dependent} />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                    <div
                                      id={id}
                                      aria-labelledby={id}
                                      className="col-xl-2 col-md-3 col-5 card-title pr-xl-4 pr-md-4 pr-2 mr-xl-2 mr-md-0  "
                                    >
                                      {dependent &&
                                        dependent.questionsAnswers &&
                                        dependent.questionsAnswers.length && (
                                          <div className={active[index] ? 'pt-3 ' : ''}>
                                            <div className="row ">
                                              <div class=" col-11 offset-2 ">
                                                <div className="row mt-1  ">
                                                  <div
                                                    className1="col-1  mt-2"
                                                    className=" mt-2"
                                                    role="progressbar"
                                                    style={{
                                                      backgroundColor:
                                                        strengthMeter.getAnswerBarColor(
                                                          dependent?.noOfAnsweredQuestions,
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
                                                          dependent?.noOfAnsweredQuestions,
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
                                                          dependent?.noOfAnsweredQuestions,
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
                                                          dependent?.noOfAnsweredQuestions,
                                                          content
                                                        ).barColors?.fourthBarColor,
                                                      height: layout?.answerBarStyle?.height,
                                                      width: '15%',
                                                    }}
                                                  ></div>

                                                  <div
                                                    className1="col-auto  mr-0 pr-0 ml-auto mt-0 pb-0   "
                                                    className="  mr-0 pr-0 ml-2 mt-0 pb-0   "
                                                    style1={{
                                                      color:
                                                        answerBarStyle?.barColors?.firstBarColor,
                                                      float: 'right',
                                                      fontSize: '8pt',
                                                      height: layout?.answerBarStyle?.messageHeight,
                                                      paddingLeftNotNeeded: '0.25rem',
                                                    }}
                                                    style={dependent?.noOfAnsweredQuestionsStyle}
                                                  >
                                                    {dependent?.noOfAnsweredQuestions} of{' '}
                                                    {dependent?.questionsAnswers?.length}
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        )}
                                    </div>
                                  </div>
                                  <div id={id} className="   " aria-labelledby={id}>
                                    {/* <div className="" disabled={waiveInsureCoverage}> */}
                                    <div className="">
                                      {(active[index] ||
                                        (current.showByDefault && !active.length)) &&
                                        dependent.questionsAnswers &&
                                        dependent.questionsAnswers.map((questionsAnswer) => {
                                          return (
                                            <>
                                              <div className="row ">
                                                {/* <div className="col-auto pr-1 ml-xl-3 ml-md-3 ml-1 "> */}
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
                                                    className="col-xl-2 col-md-3 col-5 ml-xl-auto  pl-auto pr-xl-0 px-md-3 px-xl-0 px-0  "
                                                    style={{ alignItems: 'right' }}
                                                    // disabled={waiveInsureCoverage || (disableAnswersRadioStatus && dependent.description==='Employee' )}
                                                    disabled={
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
