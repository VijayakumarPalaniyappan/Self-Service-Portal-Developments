import React, { Suspense, useEffect, useState } from 'react';
import appConfig from '../../../../appConfig';
import http from '../../../../Common/Services/HttpService';
import $ from 'jquery';
import FormGenerator from '../../../Cells/Form/FormGenerator';
//import { useSelector } from 'react-redux';
import SectionHeader from '../../../Molecules/SectionHeader';
import { useDispatch, useSelector } from 'react-redux';
import { callConstants } from '../../../../Store/Slices/Entities/constants/index';
import { constantsList } from '../../../../Common/Constants/index';
import { apiConstants } from '../../../../Common/Constants';
import {
  APIRequestParallel,
  APIRequestSequential,
  APIRequestSequential2,
  onLoadAPI,
} from '../../../../Store/Slices/Entities/response/index';
import { reduxConstants } from '../../../../Common/Constants/index';
import Loader from '../../../Atoms/Loader';
import { UPDATE_DEPENDENT_INFORMATION, UPDATE_DEPENDENT_LIST } from '../../../../Store/Slices/EmployeeProfile';
import { get } from 'lodash';

const EmployeeProfile = (props) => {
  const { currentLanguage } = useSelector((storeState) => storeState.language);
  const [content, SetContent] = useState({});
  const [layoutData, setLayoutData] = useState({});
  const [showLoader, setShowLoader] = useState(false);

  const dispatch = useDispatch();

  //get value from redux subscribe response
//   const dependentListFromSubscribe = useSelector(
//     (storeState) => storeState?.entities?.response?.onLoadResponseList?.SubscribeResponse?._Result?.contract?.insureds
//   );
//   useEffect(() => {
//   dispatch(UPDATE_DEPENDENT_LIST(dependentListFromSubscribe));
// }, [dependentListFromSubscribe]);



  let loggedUserEntity =
    useSelector((store) => eval(reduxConstants.GetLoggedUserLegalEntity.apiPath)) || {};

  let additionalInformation =
    useSelector((store) => eval(reduxConstants.GetAdditionalValues.apiPath)) || {};

  const reduxValues = useSelector(
    (storeState) => storeState?.entities?.response?.onLoadResponseList
  );

  const dataFromReduxEmploymentInformation = useSelector(
    (storeState) => storeState?.entities?.response?.onLoadResponseList
  );

  const [dependentsTable, setDependentsTable] = useState([]);

  const loginuserName = useSelector((storeState) => storeState?.auth?.userAuth?.data?.user_name);

  const dataFromRedux = useSelector((storeState) => storeState?.auth?.loggedUserEntity?.data);
  const storeFromRedux = useSelector((storeState) => storeState); 
  const dependentsList = useSelector((storeState) => storeState?.employeeProfile?.dependentsList);
  const dependentsInfo = useSelector((storeState) => storeState?.employeeProfile?.dependentsInfo);

  const getListOfEligibleProducts = useSelector(
    (storeState) => storeState?.entities?.response?.onLoadResponseList?.getListOfEligibleProducts
  );

  const getDependentInfo = async (dependentBuid) => {
    const resp = await http
    .post(appConfig.SSP_MID_URL + '/getPersonalInformation', {
      additionalInformation: {
        personBuid: dependentBuid,
      }
    }
    ).then((resp) => {
    const data = {
      dependentBuid,
      data: resp.data,
    };
    dispatch(UPDATE_DEPENDENT_INFORMATION(data))
    });
  }

  useEffect(() => {
    if ( dependentsList && dependentsList.length > 0) {
      dependentsList.forEach((dependent) => {
        const { person = {} } = dependent;
        if ( person && person.identifier && person.identifier.bUID) {
          getDependentInfo(person.identifier.bUID);
        }
      });
    }
  }, [dependentsList]);

  useEffect(() => {
    // if ( Object.keys(dependentsInfo).length === dependentsList.length ) {
      const principalBuid = dataFromRedux && dataFromRedux.person && dataFromRedux.person.bUID;
      const tableData = [];
      const relationship = {
        "CH": "Child",
        "SP": "Spouse"
      };
      const gender = {
        "gMale": "Male",
        "gFemale": "Female",
      };
      dependentsList && dependentsList.forEach((dependent) => {
        const dependentData = {};
        const dependentBuid = dependent.person.identifier.bUID;
        const insuredBuid = dependent.bUID;
        const additionalData = dependent.insured.additionalData || [];
        const isStudent = additionalData.find(additional => additional.fieldName === "ISCHFTSTUDENT");
        const isDisabled = additionalData.find(additional => additional.fieldName === "ISCHDISABLED");
        if ( dependentBuid === principalBuid) {
          return;
        }
        if (dependentsInfo[dependentBuid]) {
          dependentData['mainBuid'] = insuredBuid;
          dependentData['id'] = dependentBuid;
          dependentData['dependentFirstName'] = dependentsInfo[dependentBuid].personalInformation.firstName;
          dependentData['dependentMiddleName'] = dependentsInfo[dependentBuid].personalInformation.middleName;
          dependentData['dependentLastName'] = dependentsInfo[dependentBuid].personalInformation.lastName;
          dependentData['dependentRelationShip'] = relationship[dependent.insured.mainOwnerRelationshipToInsured];
          dependentData['dependentGender'] = gender[dependentsInfo[dependentBuid].personalInformation.gender];
          dependentData['dependentDateOfBirth'] = dependentsInfo[dependentBuid].personalInformation.dateOfBirth;

          dependentData['data'] = {
            ...dependent,
            ...dependentsInfo[dependentBuid],
            isStudent: isStudent ? "yes" : "no",
            isDisabled: isDisabled? "yes" : "no",
          };
          tableData.push(dependentData);
        }
      });
      setDependentsTable(tableData);
    // }
  }, [dependentsInfo, dependentsList]);

  useEffect(() => {
    setLayoutData({ ...dataFromRedux, employeeInformation: dataFromReduxEmploymentInformation, dependentsList, dependentsInfo, dependentsTable });
  }, [dataFromRedux, dataFromReduxEmploymentInformation, dependentsList, dependentsInfo, dependentsTable]);

  const userName = { loginName: loginuserName };

  useEffect(() => {
    /* use effect to get AddEmployee layout content dependent on language*/
    SetContent(() => require(`./Content/${currentLanguage}.json`));
  }, [currentLanguage]);

  useEffect(() => {
    /* useEffect to get all constants through API call */
    constantsList.forEach((element) => {
      dispatch(callConstants(element));
    });
  }, []);

  useEffect(() => {
    const callAPI = async () => {
      // setShowLoader(true);
      if (content && content?.layout && content?.layout?.onLoadApiCall) {
        let onLoadCalls = content.layout.onLoadApiCall;

        let data = await dispatch(
          APIRequestParallel(onLoadCalls, {
            additionalInformation: {
              getListOfEligibleProducts,
            },
          })
        );
      }
    };
    try {
      callAPI();
      // setLayoutData({ data });
    } catch (error) {
      console.log('API error: ', error);
    }

  }, [content, loggedUserEntity]);

  if (showLoader) {
    /* loader to show untill API call gets completed */
    return <Loader loading={showLoader} />;
  }

  const breadcrumbs = [
    { to: '', text: 'Employee' },
    { to: '/searchForAnEmployee', text: 'Search for an Employee' },
  ];
  /*removed breadcrumbs and current props */
  const editRecord = (id, mainId, formName = '', formik = {}, data = {}, modalName = "" ) => {
    const obj = {
      "SSN": "personalInformation.ssn",
      "dependentAddressLine1" : "personalInformation.line1",
      "dependentAddressLine2" : "personalInformation.line2",
      "dependentBirthDate" : "personalInformation.dateOfBirth",
      "dependentCity" : "personalInformation.city",
      "dependentCountry" : "personalInformation.country",
      "dependentDisabled" : "isDisabled",
      "dependentFirstName" : "personalInformation.firstName",
      "dependentFullTimeStudent" : "isStudent",
      "dependentGender" : "personalInformation.gender",
      "dependentLastName" : "personalInformation.lastName",
      "dependentMiddleName" : "personalInformation.middleName",
      "dependentRelationship" : "insured.mainOwnerRelationshipToInsured",
      "dependentState" : "personalInformation.state",
      "dependentZipCode" : "personalInformation.zipCode",
    };
    Object.keys(obj).forEach(editKey => {
      const newKey = `${formName}.${editKey}`;
      const newValue = get(data, obj[editKey], "");
      formik.setFieldValue(newKey, newValue);
    });
    formik.setFieldValue(`${formName}.editDependentBUID`, mainId);
    if ( modalName ) {
      $(`#${modalName}`).modal('show');
    }
  };

  const deleteRecord = async (dependentBuid) => {
    const resp = await http
    .post(appConfig.SSP_MID_URL + '/deleteInsured', { dependentBuid, storeFromRedux })
    .then((resp) => {
    const data = get(resp, 'data._Result.contract.insureds', []);
    dispatch(UPDATE_DEPENDENT_LIST(data));
    });
  };

  const onCloseModal = (modalName, formName, formik) => {
    const defaultKeys = {
      "Information": "You have successfully added a dependent. You can add more dependents by continuing the same process. Once you have added all your eligible dependents, click ‘Continue’ to proceed to the next screen.",
      "addDependentValidations": true,
      "dependentCountry": "USA",
      "dependentRelationship": "SP"
    };
    $(`#${modalName}`).modal('hide');
    // const dependentValues = formik && formik.values && formik.values[formName];
    // Object.keys(dependentValues).forEach(dependent => {
    //   const newKey = `${formName}.${dependent}`;
    //   if ( defaultKeys[dependent] ) {
    //     formik.setFieldValue(newKey, defaultKeys[dependent]);
    //   } else {
    //     formik.setFieldValue(newKey, "");
    //   }
    // });
    formik.resetForm();
  };

  return (
    <div>
      {/* <SectionHeader title="Employee Profile" style={content.style} /> */}
      <Suspense fallback={<div>Loading...</div>}>
        <div className="formWrapper">
          <FormGenerator
            content={content}
            {...props}
            layoutData={layoutData}
            deleteRecord={deleteRecord}
            editRecord={editRecord}
            onCloseModal={onCloseModal}
          />
        </div>
      </Suspense>
    </div>
  );
};

export default EmployeeProfile;
