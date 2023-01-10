import { createSlice } from '@reduxjs/toolkit';

const slice = createSlice({
  name: 'employeeProfile',
  initialState: {
    dependentsList: [],
    dependentsInfo: {},
    dependentSelectId: "",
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