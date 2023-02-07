import { createSlice } from '@reduxjs/toolkit';

const slice = createSlice({
  name: 'employeeProfile',
  initialState: {
    employeeProfile: {},
    dependentsList: [],
    dependentsInfo: {},
    dependentSelectId: "",
    dependentAdded: false,
    radioSelectedValue: "",
    radioSelectedValueIDTheft: "",
    radioSelectedValueLegalCoverage: "",
    radioSelectedValueTravel: "",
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
    dependentsIDTheftCoverageList: [
      {
        coverageLevel: "Employee Only",
        planType: "Pro",
      
        costPerPayPeriod : "$3.98"
      },
      {
        coverageLevel: "Employee + Family",
        planType: "Pro",
      
        costPerPayPeriod : "$6.98"
      },
      {
        coverageLevel: "Employee Only",
        planType: "Pro Plus",
      
        costPerPayPeriod : "$4.98"
      },
      {
        coverageLevel: "Employee + Family",
        planType: "Pro Plus",
      
        costPerPayPeriod : "$8.98"
      }
     
    ],
    dependentsCriticalIllnessCoverageList: [
      {
        coverageLevel: "Employee Only",
        coverageAmount: "$15,000.00",
        costPerPayPeriod : "$139.20"
      },
      {
        coverageLevel: "Employee Only",
        coverageAmount: "$15,000.00",
        costPerPayPeriod : "$203.85"
      },
      {
        coverageLevel: "Employee + Child(ren)",
        coverageAmount: "$15,000.00",
        costPerPayPeriod : "$142.05"
      },
      {
        coverageLevel: "Employee + Family",
        coverageAmount: "$15,000.00",
        costPerPayPeriod : "$206.70"
      },
      {
        coverageLevel: "Employee Only",
        coverageAmount: "$30,000.00",
        costPerPayPeriod : "$278.40"
      },
      {
        coverageLevel: "Employee + Spouse",
        coverageAmount: "$30,000.00",
        costPerPayPeriod : "$407.70"
      },
      {
        coverageLevel: "Employee + Family",
        coverageAmount: "$30,000.00",
        costPerPayPeriod : "$284.10"
      },
      {
        coverageLevel: "Employee Only",
        coverageAmount: "$30,000.00",
        costPerPayPeriod : "$413.40"
      },
      
    ],
    dependentsLegalCoverageList: [
      {
        coverageLevel: "Employee Only",
        costPerPayPeriod : "$10.25"
      },
      {
        coverageLevel: "Employee + Family",
        costPerPayPeriod : "$16.25"
      }
     
      
    ],
    dependentsTravelCoverageList: [
      {
       
        costPerPayPeriod : "$6.50"
      }
     
      
    ],
  },
  reducers: {
    SET_EMPLOYEE_PROFILE: (state, action) => {
      // console.log('EL ACTION EN SETEMPLOYEE', action);
      state.employeeProfile = action.payload;
    },
    GET_DEPENDENT_LIST: (state, action) => {
      state.dependentsList = action.payload;
      state.dependentAdded = false;
    },
    UPDATE_DEPENDENT_LIST: (state, action) => {
        state.dependentsList = action.payload;
        state.dependentAdded = true;
    },
    UPDATE_DEPENDENT_LIST_REMOVE: (state, action) => {
      state.dependentsList = action.payload;
      state.dependentAdded = false;
    },
    UPDATE_DEPENDENT_INFORMATION: (state, action) => {
        const dependentInfo = {};
        const dependentBuid = action.payload.dependentBuid;
        dependentInfo[dependentBuid] = action.payload.data;
        state.dependentsInfo = {...state.dependentsInfo, ...dependentInfo};
    },
    RADIO_SELECTED_VALUE: (employeeProfile, action) => {
      employeeProfile.radioSelectedValue = action.payload;
    },
    RADIO_SELECTED_VALUE_ID_THEFT: (employeeProfile, action) => {
      employeeProfile.radioSelectedValueIDTheft= action.payload;
    },
    RADIO_SELECTED_VALUE_LEGAL_COVERAGE: (employeeProfile, action) => {
      employeeProfile.radioSelectedValueLegalCoverage = action.payload;
    },
    RADIO_SELECTED_VALUE_TRAVEL: (employeeProfile, action) => {
      employeeProfile.radioSelectedValueTravel= action.payload;
    },
  },
});

export const { UPDATE_DEPENDENT_LIST, UPDATE_DEPENDENT_INFORMATION, GET_DEPENDENT_LIST,RADIO_SELECTED_VALUE, UPDATE_DEPENDENT_LIST_REMOVE,SET_EMPLOYEE_PROFILE,RADIO_SELECTED_VALUE_ID_THEFT,RADIO_SELECTED_VALUE_LEGAL_COVERAGE,RADIO_SELECTED_VALUE_TRAVEL } = slice.actions;


export default slice.reducer;