import React, { useEffect,useState } from 'react';
import PropTypes from 'prop-types';
import Icon from '../Icon/';
import { Styles } from './styles';
import { DISABLE_PROCESS } from '../../../Store/Slices/DisableButton';
import {
  RADIO_YES_SELECTED,
  RADIO_DISCLOSURE_SELECTED,
  RADIO_CLICKED,
  POLICY_RADIO_CLICKED,
  COVERAGE_RADIO_CLICKED,
  RADIO_DISCLOSURE_SELECTED_IDTHEFT,
  RADIO_DISCLOSURE_SELECTED_TRAVEL
} from '../../../Store/Slices/RegisterationError';
import { useDispatch, useSelector } from 'react-redux';
import { HIDE_CONTINUE_BUTTON, HIDE_BACK_BUTTON } from '../../../Store/Slices/StepForm';
import 
{ ANSWERE_QUESTION, SET_ANSWER_OPTION, SET_QUESTIONS_ANSWERED, SHOWED_ERROR, UPDATE_ANSWERED_QUESTIONS, UPDATE_ANSWERES } 
from '../../../Store/Slices/InsuredInfo';


// import './styles.css';

const RadioButtonGroup = (props) => {
  const {
    inputs,
    name,
    onChange,
    isRadio,
    defaultValue,
    value,
    requiredValidation,
    hidden,
    radioClassWrapper,
    radioLabel,
    labelClassName,
    shouldShowOnYes,
    required,
    hideElement,
    forRegisteration,
    style,
    noNeedAstrik,
    answerRadio,
    currentStep
  } = props;
  let radioClass = isRadio ? 'radioGroup' : 'radioButtonGroup';
  const dispatch = useDispatch();
  let { codeIsEntered } = useSelector((storeState) => storeState.disableButton);

  /** disable continue button if security code not entered - for Registeration */
  forRegisteration && !codeIsEntered && dispatch(DISABLE_PROCESS({ disabled: true }));
  const [selectedName, setSelectedName] = useState('');
  const { selectedoptionId,  CoverageSelection, IdTheft} = useSelector((storeState) => storeState.insuredInfo);
  let DependentInformation;
DependentInformation=CoverageSelection

  /** Set initial focus based on defpelementoraultValue */
  useEffect(() => {
    if (defaultValue) {
      onChange && onChange({ target: { name: name, value: value ? value : defaultValue } });
    }
  }, [defaultValue, value, name, onChange]);

 

  const [radioArray, setRadioArray] = useState([false, false]);
  

  const handleChange = (event) => {
    onChange && onChange(event);
    let radioDispatch = true;
    if (name === 'CoverageSelection.policyPrefSec') {
      if (event.target.value === 'Yes') {
        let tmpArr = radioArray;
        tmpArr[0] = true;
        setRadioArray(tmpArr);
        dispatch(POLICY_RADIO_CLICKED(true))

      } else {
        let tmpArr = radioArray;
        tmpArr[0] = false;
        setRadioArray(tmpArr);
        dispatch(POLICY_RADIO_CLICKED(false))


      }
    }

    if (name === 'CoverageSelection.coveragePrefSec') {
      if (event.target.value === 'Yes') {
        let tmpArr = radioArray;
        tmpArr[1] = true;
        setRadioArray(tmpArr);
        dispatch(COVERAGE_RADIO_CLICKED(true))

      } else {
        let tmpArr = radioArray;
        tmpArr[1] = false;
        // tmpArr[0] = true;
        setRadioArray(tmpArr);
        dispatch(COVERAGE_RADIO_CLICKED(false))
      }
    }


    if (radioArray[0] == false && radioArray[1] == false) {
      radioDispatch = false;
    }

    dispatch(RADIO_YES_SELECTED(radioDispatch));

    if (name === 'CoverageSelection.termsAndConditions') {
      if (event.target.value === 'No') {
        dispatch(RADIO_DISCLOSURE_SELECTED(true));
      } else if ( event.target.value === 'Yes'){
        dispatch(RADIO_DISCLOSURE_SELECTED(false));
      }
    }

    if (name === 'IdTheft.termsAndConditions') {
      if (event.target.value === 'No') {
        dispatch(RADIO_DISCLOSURE_SELECTED_IDTHEFT(true));
      } else if (( event.target.value === 'Yes')) {
        dispatch(RADIO_DISCLOSURE_SELECTED_IDTHEFT(false));
      }
    }

    if (name === 'Travel.termsAndConditions') {
      if (event.target.value === 'No') {
        dispatch(RADIO_DISCLOSURE_SELECTED_TRAVEL(true));
      } else if (( event.target.value === 'Yes')) {
        dispatch(RADIO_DISCLOSURE_SELECTED_TRAVEL(false));
      }
    }

    //   if ((name === 'CoverageSelection.termsAndConditions')){
    //     if( event.target.value === 'No'){
    //       dispatch(HIDE_CONTINUE_BUTTON({ hideContinueBtn: false }));

    //     };
    // }
  };

  const handleClick = (id, index, questionId, isAnswerRadio, inputValue, inputIndex) =>{

    console.log(DependentInformation)
    let answer = id.includes('Yes')
    ? 'Yes'
    : id.includes('No')
    ? 'No'
    : '';
    //mark question as answered
    dispatch(ANSWERE_QUESTION({ index: index, id: questionId, answered: answer, inputId:inputIndex }))
    let selectedName1 = DependentInformation[index].questionsAnswers[questionId].answers.inputs[inputIndex].name;
    //to control checked/unchecked for answers for all dependents
    dispatch(SET_ANSWER_OPTION({inputValue: inputValue, inputId: id,selectedIndex: index, selectedQuestionId: questionId,
      selectedoptionId: selectedName1}));
     if (isAnswerRadio) {
      let answered = DependentInformation[index].questionsAnswers[questionId].question.answered;
      let selectedName1 = DependentInformation[index].questionsAnswers[questionId].answers.inputs[inputIndex].name;
      setSelectedName(selectedName1)
           if (!answered)
        dispatch(UPDATE_ANSWERED_QUESTIONS({ index: index, id: questionId, answered: answer }));
      else
        dispatch(UPDATE_ANSWERES({ index: index, id: questionId, answered: answer }));
    }
    dispatch(SHOWED_ERROR(false))
  }

  const inputComponents = inputs.map((input, index) => {
    // let labelClass = (requiredValidation) ? 'isRequired ' : '';
    let labelClass = requiredValidation ? ' ' : ''; //no required color underline
    //labelClass = required ? 'required ' : '';

    if (index === 0) {
      labelClass += 'roundLeft';
    } else if (index === inputs.length - 1) {
      labelClass += 'roundRight';
    }
    const keyDate = new Date().getTime();
    let additionalClasses = hideElement ? 'hideElement' : '';

    return (
      <>
        <div className={additionalClasses + radioClassWrapper} hidden={hidden} style={style || {}}>
          <Styles />
          <label className={labelClass} key={input.value} hidden={hidden}>
            {/* <label className={labelClass} key={input.value} hidden={hidden} > */}
            <input
              type="radio"
              id={!answerRadio ?input.id || input.value : input.name}
              key={keyDate}
              name={!answerRadio ? name : input.name}
              hidden={hidden}
              checked={!answerRadio ? input.value === value :input.name=== selectedName || selectedoptionId.includes(input.name) || input.selected}
              value={input.value}
              onChange={handleChange}
              onClick={()=>answerRadio && handleClick( input.id, input.index, input.questionId, input.isAnswerRadio, input.value, input.inputIndex)}
            />
            <span key={input.icon} className={input.addSpaceClass && input.addSpaceClass}>
              <Icon icon={input.icon} />
              {input.label}
            </span>
          </label>
        </div>
      </>
    );
  });
  const radioSelectedValue = useSelector(
    (storeState) => storeState?.employeeProfile?.radioSelectedValue
  );
  
  const keyDate = new Date().getTime();
  // let additionalClasses = radioClassWrapper ? radioClassWrapper : 'pb-3';
  let additionalClasses = hideElement ? 'hideElement' : '';
  // if (!radioAdditionalClasses )
  return (
  
    <div className={!answerRadio ? 
      (shouldShowOnYes && (radioSelectedValue=='Waive' || radioSelectedValue == -1 || radioSelectedValue == "" ))? 
        'hideElement ' :
        `${radioClass} w-100 ${additionalClasses}` :
      `row pr-xl-2 mr-xl-2 ${radioClass} w-100 ${additionalClasses}`}
      style={answerRadio && {justifyContent: "end"}}
      key={keyDate}hidden={hidden}>    
    
      <div className="row">
        <div className={labelClassName} hidden={hidden}>
          {radioLabel} {required && radioLabel && !noNeedAstrik && <span>*</span>}
        </div>
      </div>
      {inputComponents}
    </div>
  );
  // else
  // return (
  //   <div className={`${radioClass}  ${additionalClasses} row py-3 no-gutters `} key={keyDate}>

  //    {inputComponents}
  //   </div>
  // );
};
RadioButtonGroup.propTypes = {
  onChange: PropTypes.func,
  name: PropTypes.string,
  hidden: PropTypes.bool,
  //required: PropTypes.bool,
  inputs: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string,
      value: PropTypes.string,
      icon: PropTypes.oneOfType([PropTypes.string, PropTypes.array]),
      label: PropTypes.string,
    })
  ),
};
RadioButtonGroup.defaultProps = {
  inputs: [],
  name: '',
  //required: false,
};

export default RadioButtonGroup;
