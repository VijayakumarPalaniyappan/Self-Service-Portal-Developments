import { createSlice } from '@reduxjs/toolkit';
import appConfig from '../../../appConfig';

const slice = createSlice({
  name: 'process',
  initialState: {
    enrollmentProcess: [],
    productList:[],
    selectedProductList:[],
    enrollmentUIProcess:[]
  },
  reducers: {
    // action => action handler
    STORE_IN_REDUX: (process, action) => {
      return {
        ...process,
        enrollmentProcess: [...process.enrollmentProcess, action.payload],
      };
    },
    PRODUCT_LIST: (process, action) => {
      return {
        ...process,
        productList: [...process.productList, action.payload],
      };
    },
    SELECTED_PRODUCT_LIST: (process, action) => {
      return { ...process, selectedProductList: action.payload };
    },
    SELECTED_PRODUCT_CHECKBOX: (process, action) => {
      return {
        ...process,
        enrollmentUIProcess: [action.payload],
      };
    },

  },
});

export const { STORE_IN_REDUX,PRODUCT_LIST,SELECTED_PRODUCT_LIST,SELECTED_PRODUCT_CHECKBOX } = slice.actions;

export default slice.reducer;
