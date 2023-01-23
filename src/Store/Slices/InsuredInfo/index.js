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
    savedAnswer: [],

    selectedName: '',

    active: [true, false, false],
    waiveInsureCoverage: false,
    questionsAnsweredForAll: false,
    dependentAnswers: [null],
    employeeEligiblity: {},
    disableAnswersRadioStatus: false,
    count: false,
  },
  reducers: {
    SET_INSURED_INFO: (insuredInfo, action) => {
      insuredInfo.DependentInformation = action.payload;
    },
    SET_WAIVE_COVERAGE: (insuredInfo, action) => {
      insuredInfo.waiveInsureCoverage = !insuredInfo.waiveInsureCoverage;
    },
    SET_QUESTIONS_ANSWERED: (insuredInfo, action) => {
      insuredInfo.questionsAnsweredForAll = !insuredInfo.questionsAnsweredForAll;
    },
    SET_EMPLOYEE_ELIGIBILITY: (insuredInfo, action) => {
      insuredInfo.employeeEligiblity = action.payload;
      insuredInfo.disableAnswersRadioStatus = true;
    },
    DISABLE_ANSWERS_RADIO_STATUS: (insuredInfo) => {
      insuredInfo.disableAnswersRadioStatus = true;
    },
    ENABLE_ANSWERS_RADIO_STATUS: (insuredInfo) => {
      insuredInfo.disableAnswersRadioStatus = false;
    },
    UPDATE_ANSWERED_QUESTIONS: (insuredInfo, action) => {
      insuredInfo.DependentInformation[action.payload.index].noOfAnsweredQuestions =
        insuredInfo.DependentInformation[action.payload.index].noOfAnsweredQuestions + 1;
      insuredInfo.DependentInformation[action.payload.index].questionsAnswers[
        action.payload.id
      ].question.answered = action.payload.answered;
      let noOfAnsweredQuestions =
        insuredInfo.DependentInformation[action.payload.index].noOfAnsweredQuestions;
      let noOfTotalQuestions =
        insuredInfo.DependentInformation[action.payload.index].questionsAnswers.length;
      if (noOfAnsweredQuestions === noOfTotalQuestions) {
        insuredInfo.DependentInformation[action.payload.index].answeredAllQuestions = true;
        insuredInfo.dependentAnswers[action.payload.index] = true;
      }
      let dependentsQues = insuredInfo.DependentInformation.filter(
        (arr) => arr.questionsAnswers?.length > 0
      );

      insuredInfo.dependentAnswers.length === dependentsQues.length &&
      insuredInfo.dependentAnswers.indexOf(null) === -1 &&
      insuredInfo.dependentAnswers.indexOf(false) === -1
        ? (insuredInfo.questionsAnsweredForAll = true)
        : (insuredInfo.questionsAnsweredForAll = false);
    },
    UPDATE_ANSWERES: (insuredInfo, action) => {
      insuredInfo.DependentInformation[action.payload.index].questionsAnswers[
        action.payload.id
      ].question.answered = action.payload.answered;
    },
    ANSWERE_QUESTION: (insuredInfo, action) => {
      if (action.payload.inputId === 0) {
        insuredInfo.DependentInformation[action.payload.index].questionsAnswers[
          action.payload.id
        ].answers.inputs[0].selected = true;
        insuredInfo.DependentInformation[action.payload.index].questionsAnswers[
          action.payload.id
        ].answers.inputs[1].selected = false;
      } else if (action.payload.inputId === 1) {
        insuredInfo.DependentInformation[action.payload.index].questionsAnswers[
          action.payload.id
        ].answers.inputs[1].selected = true;
        insuredInfo.DependentInformation[action.payload.index].questionsAnswers[
          action.payload.id
        ].answers.inputs[0].selected = false;
      }
    },
    SET_ANSWER_OPTION: (insuredInfo, action) => {
      insuredInfo.selectedAnswer = action.payload.inputValue;
      insuredInfo.inputId = action.payload.inputId;
      insuredInfo.selectedIndex = action.payload.selectedIndex;
      insuredInfo.selectedQuestionId = action.payload.selectedQuestionId;
      let temp = `${action.payload.selectedQuestionId}${action.payload.selectedIndex}`;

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
      } else insuredInfo.active[action.payload.index] = !insuredInfo.active[action.payload.index];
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
} = slice.actions;
export default slice.reducer;
