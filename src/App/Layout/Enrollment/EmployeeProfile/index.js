import React, { Suspense, useEffect, useState } from 'react';
import moment from 'moment';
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
import { UPDATE_DEPENDENT_INFORMATION, UPDATE_DEPENDENT_LIST, GET_DEPENDENT_LIST, UPDATE_DEPENDENT_LIST_REMOVE } from '../../../../Store/Slices/EmployeeProfile';
import { STORE_DEPENDENT_ADDRESS, HIDE_ROW } from '../../../../Store/Slices/HideShowRow';
import { get, uniq } from 'lodash';
import { current } from '@reduxjs/toolkit';

const EmployeeProfile = (props) => {
  const { currentLanguage } = useSelector((storeState) => storeState.language);
  const [content, SetContent] = useState({});
  const [layoutData, setLayoutData] = useState({});
  const [showLoader, setShowLoader] = useState(false);
  const [displayContent, setDisplayContent] =useState({'DependentInformation': [] });
  const [modalTitle, setModalTitle] = useState('');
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

  const contractBuid = useSelector(
    (storeState) =>
      storeState?.entities?.response?.onLoadResponseList?.SearchGBPForLegalEntity?._Result[0]?.contract?.buid
    // (storeState) => storeState?.auth?.loggedUserEntity?.data?.person?.personDetails?._Result[2]
  );


  const [dependentsTable, setDependentsTable] = useState([]);
  const [dependentsCoverageTable, setDependentsCoverageTable] = useState([]);
  const loginuserName = useSelector((storeState) => storeState?.auth?.userAuth?.data?.user_name);

  const dataFromRedux = useSelector((storeState) => storeState?.auth?.loggedUserEntity?.data);
  const storeFromRedux = useSelector((storeState) => storeState); 
  const employeeProfile = useSelector((storeState) => storeState?.employeeProfile?.employeeProfile);
  const dependentsList = useSelector((storeState) => storeState?.employeeProfile?.dependentsList);
  const dependentsInfo = useSelector((storeState) => storeState?.employeeProfile?.dependentsInfo);
  const dependentAdded = useSelector((storeState) => storeState?.employeeProfile?.dependentAdded);

  const currentStep = useSelector((storeState) => storeState?.stepForm?.currentStep);
  const dependentsCoverageList = useSelector((storeState) => storeState?.employeeProfile?.dependentsCoverageList);
  const dependentsIDTheftCoverageList = useSelector((storeState) => storeState?.employeeProfile?.dependentsIDTheftCoverageList);
  const dependentsLegalCoverageList= useSelector((storeState) => storeState?.employeeProfile?.dependentsLegalCoverageList);
  const dependentsTravelCoverageList = useSelector((storeState) => storeState?.employeeProfile?.dependentsTravelCoverageList);
  const dependentsCriticalIllnessCoverageList = useSelector((storeState) => storeState?.employeeProfile?.dependentsCriticalIllnessCoverageList);
  const getListOfEligibleProducts = useSelector(
    (storeState) => storeState?.entities?.response?.onLoadResponseList?.getListOfEligibleProducts
  );  
  const getDependentList = async () => {
  const resp = await http
  .post(appConfig.SSP_MID_URL + '/getProcess', {
    currentReduxState: storeFromRedux
  }
  ).then((resp) => {
    const insuredsList = (resp && resp.data && resp.data._Result && resp.data._Result.contract && resp.data._Result.contract.insureds) || [];
    if ( insuredsList.length ) {
      dispatch(GET_DEPENDENT_LIST(insuredsList));
    }
});
};

  const SSNParser = (SSN) => {
    let newSSN = SSN.replace(/\D/g, '');
    newSSN = newSSN.replace(/^(\d{3})(\d{1,2})/, '$1-$2');
    newSSN = newSSN.replace(/^(\d{3})-(\d{2})(.+)/, '$1-$2-$3');
    newSSN = newSSN.substring(0, 11);
    return newSSN;
  };

  useEffect(() => {
    getDependentList();
  }, []);

  const getDependentInfo = async (dependentBuid) => {
    const resp = await http
    .post(appConfig.SSP_MID_URL + '/getPersonalInformation', {
      additionalInformation: {
        personBuid: dependentBuid,
      }
    }
    ).then((resp) => {
      const responseData = resp.data;
      if ( responseData && responseData.personalInformation && responseData.personalInformation.ssn ) {
        responseData.personalInformation.ssn = SSNParser(responseData.personalInformation.ssn);
      }
    const data = {
      dependentBuid,
      data: responseData,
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

  // useEffect(() => {
  //   if ( dependentsCoverageList && dependentsCoverageList.length > 0) {
  //     setDependentsCoverageTable(dependentsCoverageList)
  //   }
  //   if ( dependentsIDTheftCoverageList && dependentsIDTheftCoverageList.length > 0) {
  //     setDependentsCoverageTable(dependentsIDTheftCoverageList)
  //   }
  // }, [dependentsCoverageList]);

  useEffect(() => {
    if ( dependentsCoverageList && dependentsCoverageList.length > 0 && (currentStep =="CoverageSelection") ) {
     
      
      setDependentsCoverageTable(dependentsCoverageList)
    }
    if ( dependentsIDTheftCoverageList && dependentsIDTheftCoverageList.length > 0  && (currentStep =="IdTheft")) {
  
      setDependentsCoverageTable(dependentsIDTheftCoverageList)
    }

    if ( dependentsTravelCoverageList && dependentsTravelCoverageList.length > 0  && (currentStep =="Travel")) {
     
      setDependentsCoverageTable(dependentsTravelCoverageList)
    }

    if ( dependentsLegalCoverageList && dependentsLegalCoverageList.length > 0  && (currentStep =="LegalCoverage")) {
  
      setDependentsCoverageTable(dependentsLegalCoverageList)
    }
    if ( dependentsCriticalIllnessCoverageList && dependentsCriticalIllnessCoverageList.length > 0  && (currentStep =="CriticalIllness")) {
     
      setDependentsCoverageTable(dependentsCriticalIllnessCoverageList)
    }
  }, [dependentsCoverageList,dependentsIDTheftCoverageList,dependentsLegalCoverageList,dependentsCriticalIllnessCoverageList,currentStep]);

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
        "gUndisclosed": "Undisclosed"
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
          const liveInSameAddress = dependentsInfo['liveInSameAddress'] === 'pcActorContact' ? true : false;
          dependentData['mainBuid'] = insuredBuid;
          dependentData['id'] = dependentBuid;
          dependentData['dependentFirstName'] = dependentsInfo[dependentBuid].personalInformation.firstName;
          dependentData['dependentMiddleName'] = dependentsInfo[dependentBuid].personalInformation.middleName;
          dependentData['dependentLastName'] = dependentsInfo[dependentBuid].personalInformation.lastName;
          dependentData['dependentRelationShip'] = relationship[dependent.insured.mainOwnerRelationshipToInsured];
          dependentData['dependentGender'] = gender[dependentsInfo[dependentBuid].personalInformation.gender];
          dependentData['dependentDateOfBirth'] = moment(dependentsInfo[dependentBuid].personalInformation.dateOfBirth).format('MM-DD-YYYY');
          dependentData['liveInSameAddress'] = liveInSameAddress;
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

  const parseContent = (formName) => {
    const elementsToShow = [];
    let currentContent = (displayContent && displayContent[formName]) || [];
    if ( dependentsList.length > 1 ) {
      currentContent = currentContent.filter(e => e !== 'dependentTitle');
      currentContent.push('addedDependentMessage');
    } else {
      currentContent = currentContent.filter(e => e !== 'addedDependentMessage');
      delete currentContent['addedDependentMessage'];
      currentContent.push('dependentTitle');
    }

    if ( dependentAdded ) {
      currentContent.push('addedDependentTitle');
    } else {
      currentContent = currentContent.filter(e => e !== 'addedDependentTitle');
    }
    const newContentObj = {};
    newContentObj[formName] = uniq(currentContent);
    setDisplayContent(newContentObj);
  };

  useEffect(() => {
    parseContent('DependentInformation');
    setLayoutData({ ...dataFromRedux, employeeInformation: dataFromReduxEmploymentInformation, dependentsList, dependentsInfo, dependentsTable, dependentsCoverageTable });
  }, [dataFromRedux, dataFromReduxEmploymentInformation, dependentsList, dependentsInfo, dependentsTable, dependentsCoverageTable]);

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
              contractBuid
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
      "liveInSameAddress": "personalInformation.liveInSameAddress"
    };
    let liveInSameAddress = false;
    const newAddress = {
      city: "",
      country: "",
      line1: "",
      line2: "",
      state: "",
      zipCode: "",
    };
    Object.keys(obj).forEach(editKey => {
      const newKey = `${formName}.${editKey}`;
      let newValue = get(data, obj[editKey], "");
      // Fill Address
      if ( editKey === 'dependentAddressLine1' ) {
        newAddress.line1 = newValue;
      } else if ( editKey === 'dependentAddressLine2' ) {
        newAddress.line2 = newValue;
      } else if ( editKey === 'dependentCity' ) {
        newAddress.city = newValue;
      } else if ( editKey === 'dependentCountry' ) {
        newAddress.country = newValue;
      } else if ( editKey === 'dependentState' ) {
        newAddress.state = newValue;
      } else if ( editKey === 'dependentZipCode' ) {
        newAddress.zipCode = newValue;
      }
      // Validation for liveInSameAddress
      if( editKey === 'liveInSameAddress' ) {
        liveInSameAddress = newValue === 'pcActorContact' ? true : false;
        newValue = liveInSameAddress;
      }
      formik.setFieldValue(newKey, newValue);
    });
    formik.setFieldValue(`${formName}.editDependentBUID`, mainId);
    if ( modalName ) {
      $(`#${modalName}`).modal('show');
      setModalTitle("Edit Dependent");
      if ( liveInSameAddress ) { 
        dispatch(HIDE_ROW(liveInSameAddress));
        dispatch(STORE_DEPENDENT_ADDRESS(newAddress));
      }
    }
  };

  const deleteRecord = async (dependentBuid, modalName = '', formik = {}) => {
    const resp = await http
    .post(appConfig.SSP_MID_URL + '/deleteInsured', { dependentBuid, storeFromRedux })
    .then((resp) => {
      const data = get(resp, 'data._Result.contract.insureds', []);
      dispatch(UPDATE_DEPENDENT_LIST_REMOVE(data));
      setModalTitle('Add Dependent');
      formik.resetForm();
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
    setModalTitle('Add Dependent');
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
            displayContent={displayContent}
            modalTitle={modalTitle}
            setModalTitle={setModalTitle}
          />
        </div>
      </Suspense>
    </div>
  );
};

export default EmployeeProfile;
