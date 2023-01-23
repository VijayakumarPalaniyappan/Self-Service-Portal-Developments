import { createSlice } from '@reduxjs/toolkit';

const slice = createSlice({
  name: 'employeeProfile',
  initialState: {
    dependentsList: [],
    dependentsInfo: {},
    dependentSelectId: "",
    dependentsCoverageList: [
      {
        coverageLevel: "Employee Only",
        planType: "Low",
        typeOfCoverage: "24 Hour",
        costPerPayPeriod : "$3.48"
      },
      {
        coverageLevel: "Employee + Spouse",
        planType: "Low",
        typeOfCoverage: "24 Hour",
        costPerPayPeriod : "$5.50"
      },
      {
        coverageLevel: "Employee + Child(ren)",
        planType: "Low",
        typeOfCoverage: "24 Hour",
        costPerPayPeriod : "$6.39"
      },
      {
        coverageLevel: "Employee + Family",
        planType: "Low",
        typeOfCoverage: "24 Hour",
        costPerPayPeriod : "$8.42"
      },
      {
        coverageLevel: "Employee Only",
        planType: "Medium",
        typeOfCoverage: "24 Hour",
        costPerPayPeriod : "$4.48"
      },
      {
        coverageLevel: "Employee + Spouse",
        planType: "Medium",
        typeOfCoverage: "24 Hour",
        costPerPayPeriod : "$6.50"
      },
      {
        coverageLevel: "Employee + Family",
        planType: "Medium",
        typeOfCoverage: "24 Hour",
        costPerPayPeriod : "$9.39"
      },
      {
        coverageLevel: "Employee Only",
        planType: "High",
        typeOfCoverage: "24 Hour",
        costPerPayPeriod : "$5.42"
      },
      {
        coverageLevel: "Employee + Spouse",
        planType: "High",
        typeOfCoverage: "24 Hour",
        costPerPayPeriod : "$7.89"
      },
      {
        coverageLevel: "Employee + Child(ren)",
        planType: "High",
        typeOfCoverage: "24 Hour",
        costPerPayPeriod : "$10.42"
      },
      {
        coverageLevel: "Employee + Family",
        planType: "High",
        typeOfCoverage: "24 Hour",
        costPerPayPeriod : "$11.49"
      }
    ],
  },
  reducers: {
    UPDATE_DEPENDENT_LIST: (state, action) => {
        state.dependentsList = action.payload;
    },
    UPDATE_DEPENDENT_INFORMATION: (state, action) => {
        const dependentInfo = {};
        const dependentBuid = action.payload.dependentBuid;
        dependentInfo[dependentBuid] = action.payload.data;
        state.dependentsInfo = {...state.dependentsInfo, ...dependentInfo};
    },
  },
});

export const { UPDATE_DEPENDENT_LIST, UPDATE_DEPENDENT_INFORMATION } = slice.actions;

export default slice.reducer;