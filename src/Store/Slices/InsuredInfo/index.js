import { createSlice } from '@reduxjs/toolkit';

const slice = createSlice({
  name: 'insuredInfo',
  initialState: {
    DependentInformation: [],
    selectedAnswer: '',
    selectedQuestionId: '',
    selectedIndex: '',
    inputId: '',
    selectedoptionId: [],
    selectedoptionIdCriticalIllness: [],

    savedAnswer: [],

    selectedName: '',

    active: [true, false, false],
    waiveInsureCoverage: false,
    questionsAnsweredForAll: false,
    dependentAnswers: [null],
    employeeEligiblity: {},
    disableAnswersRadioStatus: null,
    count: false,
    eligibilityMessages: [],
    editAnswers: null,
    disableAll: null,
    skipProduct: null,
    notEligibleDependent: null,
    showedError: null,
  },
  reducers: {
    SET_INSURED_INFO: (insuredInfo, action) => {
      let key = action.payload.currentStep;
      insuredInfo[key] = action.payload.data;
    },
    SET_INSURED_INFO_THEFT: (insuredInfo, action) => {
      let key = action.payload.currentStep;
      insuredInfo[key] = action.payload.data;
    },
    SET_INSURED_INFO_TRAVEL: (insuredInfo, action) => {
      let key = action.payload.currentStep;
      insuredInfo[key] = action.payload.data;
    },
    SET_INSURED_INFO_LEGAL_COVERAGE: (insuredInfo, action) => {
      let key = action.payload.currentStep;
      insuredInfo[key] = action.payload.data;
    },
    SET_INSURED_INFO_CRITICAL_ILLNESS: (insuredInfo, action) => {
      let key = action.payload.currentStep;
      insuredInfo[key] = action.payload.data;
    },
    SET_INSURED_INFO_FIRST_OPTION: (insuredInfo, action) => {
      insuredInfo.firstOption = action.payload.data;
    },
    SET_INSURED_INFO_SECOND_OPTION: (insuredInfo, action) => {
      insuredInfo.secondOption = action.payload.data;
    },
    SET_INSURED_INFO_THIRD_OPTION: (insuredInfo, action) => {
      insuredInfo.thirdOption = action.payload.data;
    },
    SET_WAIVE_COVERAGE: (insuredInfo, action) => {
      insuredInfo.waiveInsureCoverage = !insuredInfo.waiveInsureCoverage;
    },
    SET_QUESTIONS_ANSWERED: (insuredInfo, action) => {
      insuredInfo.questionsAnsweredForAll = !insuredInfo.questionsAnsweredForAll;
    },
    SET_EMPLOYEE_ELIGIBILITY: (insuredInfo, action) => {
      insuredInfo.employeeEligiblity = action.payload;
      // insuredInfo.disableAnswersRadioStatus = true;
    },
    // DISABLE_ANSWERS_RADIO_STATUS: (insuredInfo) => {
    //   insuredInfo.disableAnswersRadioStatus = true;
    // },
    DISABLE_ANSWERS_RADIO_STATUS: (insuredInfo, action) => {
      if (
        insuredInfo.currentScenario !== 'cThird' &&
        action.payload.currentStep === 'CoverageSelection'
      )
        for (let i = 0; i < insuredInfo.CoverageSelection.length; i++)
          insuredInfo.CoverageSelection[i].editAnswers = action.payload.editStatus;
      else if (insuredInfo.currentScenario === 'cThird')
        for (let i = 0; i < insuredInfo.thirdOption.length; i++)
          insuredInfo.thirdOption[i].editAnswers = action.payload.editStatus;
      insuredInfo.disableAnswersRadioStatus = true; //action.payload;
    },
    ENABLE_ANSWERS_RADIO_STATUS: (insuredInfo, action) => {
      insuredInfo.disableAnswersRadioStatus = false;
      //insuredInfo.editAnswers = true;
      // insuredInfo.DependentInformation[action.payload.index].editAnswers=action.payload.editStatus;
      if (
        insuredInfo.currentScenario !== 'cThird' &&
        action.payload.currentStep === 'CoverageSelection'
      )
        for (let i = 0; i < insuredInfo.CoverageSelection.length; i++)
          insuredInfo.CoverageSelection[i].editAnswers = action.payload.editStatus;
      else if (insuredInfo.currentScenario === 'cThird')
        for (let i = 0; i < insuredInfo.thirdOption.length; i++)
          insuredInfo.thirdOption[i].editAnswers = action.payload.editStatus;
    },
    UPDATE_ANSWERED_QUESTIONS: (insuredInfo, action) => {
      if (insuredInfo.CoverageSelection[action.payload.index].noOfAnsweredQuestions < 4) {
        insuredInfo.CoverageSelection[action.payload.index].noOfAnsweredQuestions =
          insuredInfo.CoverageSelection[action.payload.index].noOfAnsweredQuestions + 1;
        insuredInfo.CoverageSelection[action.payload.index].questionsAnswers[
          action.payload.id
        ].question.answered = action.payload.answered;
        let noOfAnsweredQuestions =
          insuredInfo.CoverageSelection[action.payload.index].noOfAnsweredQuestions;
        let noOfTotalQuestions =
          insuredInfo.CoverageSelection[action.payload.index].questionsAnswers.length;
        if (noOfAnsweredQuestions === noOfTotalQuestions) {
          insuredInfo.CoverageSelection[action.payload.index].answeredAllQuestions = true;
          insuredInfo.dependentAnswers[action.payload.index] = true;
        }
        let dependentsQues = insuredInfo.CoverageSelection.filter(
          (arr) => arr.questionsAnswers?.length > 0
        );

        insuredInfo.dependentAnswers.length === dependentsQues.length &&
        insuredInfo.dependentAnswers.indexOf(null) === -1 &&
        insuredInfo.dependentAnswers.indexOf(false) === -1
          ? (insuredInfo.questionsAnsweredForAll = true)
          : (insuredInfo.questionsAnsweredForAll = false);
      }
    },
    UPDATE_ANSWERES: (insuredInfo, action) => {
      insuredInfo.CoverageSelection[action.payload.index].questionsAnswers[
        action.payload.id
      ].question.answered = action.payload.answered;
    },
    ANSWERE_QUESTION: (insuredInfo, action) => {
      if (action.payload.inputId === 0) {
        insuredInfo.CoverageSelection[action.payload.index].questionsAnswers[
          action.payload.id
        ].answers.inputs[0].selected = true;
        insuredInfo.CoverageSelection[action.payload.index].questionsAnswers[
          action.payload.id
        ].answers.inputs[1].selected = false;
      } else if (action.payload.inputId === 1) {
        insuredInfo.CoverageSelection[action.payload.index].questionsAnswers[
          action.payload.id
        ].answers.inputs[1].selected = true;
        insuredInfo.CoverageSelection[action.payload.index].questionsAnswers[
          action.payload.id
        ].answers.inputs[0].selected = false;
      }
    },
    SET_ANSWER_OPTION: (insuredInfo, action) => {
      insuredInfo.selectedAnswer = action.payload.inputValue;
      insuredInfo.inputId = action.payload.inputId;
      insuredInfo.selectedIndex = action.payload.selectedIndex;
      insuredInfo.selectedQuestionId = action.payload.selectedQuestionId;
      let temp = `${action.payload.selectedIndex}${action.payload.selectedQuestionId}`;
      if (!insuredInfo.selectedoptionId.includes(action.payload.selectedoptionId))
        insuredInfo.selectedoptionId = [
          ...insuredInfo.selectedoptionId.filter((arr) => !arr.includes(temp)),
          action.payload.selectedoptionId,
        ];

      insuredInfo.selectedName = action.payload.selectedName;
    },
    SET_ACTIVE: (insuredInfo, action) => {
      if (insuredInfo.active.includes(true) && !insuredInfo.active[action.payload.index]) {
        for (let i = 0; i < insuredInfo.active.length; i++) {
          if (insuredInfo.active[i] === true) insuredInfo.active[i] = false;
        }
        insuredInfo.active[action.payload.index] = !insuredInfo.active[action.payload.index];
      } else {
        insuredInfo.active[action.payload.index] = !insuredInfo.active[action.payload.index];
      }
    },
    SET_All_INACTIVE: (insuredInfo) => {
      for (let i = 0; i < 3; i++) {
        insuredInfo.active[i] = false;
      }
    },
    SET_FIRST_ACTIVE: (insuredInfo) => {
      for (let i = 0; i < 3; i++) {
        if (i === 0) insuredInfo.active[i] = true;
        else insuredInfo.active[i] = false;
      }
    },
    SET_ELIGIBILITY_MESSAGES: (insuredInfo, action) => {
      for (let i = 0; i < action.payload.length; i++) {
        insuredInfo.eligibilityMessages[i] = action.payload[i];
      }
    },
    SET_DEPENDENT_ELIGIBILITY: (insuredInfo, action) => {
      if (
        insuredInfo.currentScenario !== 'cThird' &&
        action.payload.currentStep === 'CoverageSelection'
      ) {
        if (action.payload.temp[0]?.length === 0) {
          insuredInfo.disableAll = false;
          for (let i = 0; i < action.payload.temp.length; i++) {
            insuredInfo.CoverageSelection[i].eligibleForCoverage =
              action.payload.temp[i].length === 0;
          }
        } else {
          insuredInfo.disableAll = true;
          insuredInfo.skipProduct = true;

          for (let i = 0; i < action.payload.temp.length; i++) {
            insuredInfo.CoverageSelection[i].eligibleForCoverage = false;
          }
        }
      } else if (insuredInfo.currentScenario === 'cThird') {
        if (action.payload.temp[0].length === 0) {
          insuredInfo.disableAll = false;
          for (let i = 0; i < action.payload.temp.length; i++) {
            insuredInfo.thirdOption[i].eligibleForCoverage = action.payload.temp[i].length === 0;
          }
        } else {
          insuredInfo.disableAll = true;
          insuredInfo.skipProduct = true;

          for (let i = 0; i < action.payload.temp.length; i++) {
            insuredInfo.thirdOption[i].eligibleForCoverage = false;
          }
        }
      }
    },
    SET_EDIT_ANSWERS: (insuredInfo, action) => {
      if (
        insuredInfo.currentScenario !== 'cThird' &&
        action.payload.currentStep === 'CoverageSelection'
      )
        insuredInfo.CoverageSelection[action.payload.index].editAnswers = action.payload.editStatus;
      else if (insuredInfo.currentScenario === 'cThird')
        insuredInfo.thirdOption[action.payload.index].editAnswers = action.payload.editStatus;
    },
    SKIP_PRODUCT: (insuredInfo) => {
      insuredInfo.skipProduct = insuredInfo.disableAll;
    },
    NOT_ELIGIBLE_DEPENDENT: (insuredInfo) => {
      insuredInfo.notEligibleDependent = insuredInfo.disableAnswersRadioStatus;
    },
    SHOWED_ERROR: (insuredInfo, action) => {
      insuredInfo.showedError = action.payload;
    },
    CHANGE_SCENARIO: (insuredInfo, action) => {
      insuredInfo.currentScenario = action.payload.value;
      let DependentInformation;
      if (action.payload.value === 'CoverageSelection')
        DependentInformation = insuredInfo.CoverageSelection;
      else if (action.payload.value === 'IdTheft') DependentInformation = insuredInfo.IdTheft;
      else DependentInformation = null;

      if (action.payload.currentStep === 'CoverageSelection') {
        DependentInformation =
          action.payload.value === 'cFirst'
            ? insuredInfo.firstOption
            : action.payload.currentStep === 'cSecond'
            ? insuredInfo.secondOption
            : action.payload.value === 'cThird'
            ? insuredInfo.thirdOption
            : insuredInfo.CoverageSelection;
      } else if (action.payload.currentStep === 'IdTheft')
        DependentInformation = insuredInfo.IdTheft;
      else DependentInformation = null;
    },
  },
});

export const {
  SET_INSURED_INFO,
  SET_WAIVE_COVERAGE,
  SET_QUESTIONS_ANSWERED,
  SET_EMPLOYEE_ELIGIBILITY,
  UPDATE_ANSWERED_QUESTIONS,
  SET_FIRST_ACTIVE,
  UPDATE_ANSWERES,
  SET_ANSWER_OPTION,
  ANSWERE_QUESTION,
  SET_ACTIVE,
  SET_All_INACTIVE,
  SET_ANSWERS_RADIO_STATUS,
  ENABLE_ANSWERS_RADIO_STATUS,
  SET_ELIGIBILITY_MESSAGES,
  SET_DEPENDENT_ELIGIBILITY,
  DISABLE_ANSWERS_RADIO_STATUS,
  SET_EDIT_ANSWERS,
  SKIP_PRODUCT,
  NOT_ELIGIBLE_DEPENDENT,
  SHOWED_ERROR,
  SET_INSURED_INFO_THEFT,
  SET_INSURED_INFO_TRAVEL,
  SET_INSURED_INFO_FIRST_OPTION,
  SET_INSURED_INFO_SECOND_OPTION,
  SET_INSURED_INFO_THIRD_OPTION,
  CHANGE_SCENARIO,
  SET_INSURED_INFO_LEGAL_COVERAGE,
  SET_INSURED_INFO_CRITICAL_ILLNESS,
} = slice.actions;
export default slice.reducer;
