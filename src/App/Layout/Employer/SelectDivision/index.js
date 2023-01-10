import React, { Suspense, useEffect, useState } from 'react';
import InnerFormGenerator from '../../../Cells/Form/InnerFormGenerator';
//import { useSelector } from 'react-redux';
import { useSelector,useDispatch } from 'react-redux';
import './styles.css';
import { APIRequestAction } from '../../../../Store/Slices/Entities/response';
import {reduxConstants} from '../../../../Common/Constants/index';

const SelectDivision = (props) => {
  
  const dispatch = useDispatch();
  const { currentLanguage } = useSelector((storeState) => {
    return storeState.language;
  });
  let loggedUserEntity = useSelector((store) => eval(reduxConstants.GetLoggedUserLegalEntity.apiPath)) || {};

  const [content, SetContent] = useState({});
  const [SetFormData] = useState({});

  useEffect(() => {
    /* use effect to get Company Profile layout content dependent on language */
    SetContent(() => require(`./Content/${currentLanguage}.json`));
  }, [currentLanguage]);

  useEffect(() => {
    /* function to use Node mapper to form Company Profile formData */
    const getCompanyProfileDetails = async () => {
      if (Object.keys(loggedUserEntity).length > 0) {
        let companyProfileDetails = await dispatch(APIRequestAction(loggedUserEntity));
        SetFormData(companyProfileDetails)
      }
    };
    getCompanyProfileDetails();
  }, [loggedUserEntity]);

  //const breadcrumbs = [{ to: '', text: 'Search for an Enrollment' }];

  const setContractInformation = (buid) => {
    let { formik } = props;
    let newSelectDivions = { contractNumber: buid };
    formik.setValues({
      ...formik.values,
      [props.parentForm]: {
        ...formik.values[props.parentForm],
        [props.parentForm]: { ...newSelectDivions },
      },
    });
  };
  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
        <div className="groupInfoEmpWrapper">
          {/*  <InnerFormGenerator
          {...props}
            content={content}
            formData={formData}
            dispalyMode={true}
            cardBorder="panel-card-border"
            showTitle={true}
            
          /> */}
          <InnerFormGenerator
            {...props}
            selectOptions={[
              {
                value: '318843713_101',
                label: 'Contract Number  2021/4800000509',
                status: 'cProject',
              },
              {
                value: '318843713_102',
                label: 'Contract Number  2021/4800000513',
                status: 'cActive',
              },
              {
                value: '318843713_104',
                label: 'Contract Number  2021/4800000520',
                status: 'cProject',
              },
              {
                value: '318843713_202',
                label: 'Contract Number  2021/4800000524',
                status: 'cProject',
              },
              {
                value: '318843713_204',
                label: 'Contract Number  2021/4800000528',
                status: 'cProject',
              },
              {
                value: '318843713_301',
                label: 'Contract Number  2021/4800000535',
                status: 'cActive',
              },
              {
                value: '318843713_401',
                label: 'Contract Number  2021/4800000539',
                status: 'cActive',
              },
            ]}
            content={content}
            setContractInformation={setContractInformation}
          />
        </div>
      </Suspense>
    </div>
  );
};

export default SelectDivision;
