import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
// import './styles.css';
import { Styles } from './styles';
import CardGenerator from '../../Cells/Card/CardGenerator/index';
import ServiceHelper from '../../../App/Utils/Helper/MappingHelper';
import dataService from '../../../Common/Services/DataService';
import { APIRequestAction } from '../../../Store/Slices/Entities/response';
import { onLoadAPI } from '../../../Store/Slices/Entities/response';
import { updateCallStatus } from '../../../Store/Slices/Entities/response';
import { useHistory } from 'react-router-dom';
import $ from 'jquery';
import * as Yup from 'yup';
import { useFormik } from 'formik';
import { array, object } from 'yup';
import Button from '../../Atoms/Button/index';
import { getElements } from '../../../Store/Slices/Entities/response/index';
import { reduxConstants } from '../../../Common/Constants/index';

// import default minimal styling or your own styling
const EnrollmentHomePageView = (props) => {
  let history = useHistory();

  return (
    <div>
      <Styles />

      <div className="container-fluid">
        <div className="row text-center">
          <div className="col-12 py-3">
            <h1>Welcome to Enrollment</h1>
          </div>
          <div className="col-12 py-3">
            <Button
              outline
              type="button"
              onClick={() => {
                history.push('/enrollment/employeeProfile');
              }}
            >
              Start Enrollment
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnrollmentHomePageView;
