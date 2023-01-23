import { useState } from 'react';
import { useHistory } from 'react-router-dom';

const useFormProgress = (props) => {
  // const { completedSteps } = useSelector(
  //   (storeState) => storeState.entities.response
  // );
  const [currentStep, setCurrentStep] = useState(0);
  const [visitedStep, setVisitedStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState([]);
  //const dispatch = useDispatch();
  let history = useHistory();

  const goForward = (
    formName,
    content,
    dirty,
    errors,
    setTouched,
    touched,
    formValues,
    skipSteps
  ) => {
    /* function to go next step*/
    //console.log(errors[formName]);
    let formErrors = null;
    /* if(formName == "EmployeeAdd") {
      let currentFrom = formValues[formName]
      for (let key in currentFrom.values) {
        currentFrom.values[key]
      }
       content = currentFrom.content
       dirty = currentFrom.dirty
       errors = currentFrom.errors
       setTouched = currentFrom.setTouched
       touched = currentFrom.touched
       let tempTouched = { ...touched[formName] };
       let contentData = content.forms ? content.forms[formName] : null;
       if (!(contentData && contentData.skipAndGo)){
        formErrors = errors[formName];
        for (let field in errors[formName]) {
          if (Array.isArray(errors[formName])) {
            for (let fieldUnit in errors[formName][field]) {
              tempTouched = { ...tempTouched, [field]: { ...tempTouched[field], [fieldUnit]: true } };
            }
          } else {
            tempTouched = { ...tempTouched, [field]: true };
          }
        }
        setTouched({ ...touched, [formName]: { ...tempTouched } });
      }
    } */

    let tempTouched = { ...touched[formName] };
    let contentData = content.forms ? content.forms[formName] : null;

    if (!(contentData && contentData.skipAndGo && Object.keys(tempTouched).length === 0)) {
      formErrors = errors[formName];
      for (let field in errors[formName]) {
        if (Array.isArray(errors[formName])) {
          for (let fieldUnit in errors[formName][field]) {
            tempTouched = { ...tempTouched, [field]: { ...tempTouched[field], [fieldUnit]: true } };
          }
        } else {
          tempTouched = { ...tempTouched, [field]: true };
        }
      }
      setTouched({ ...touched, [formName]: { ...tempTouched } });
    }
    /* checking wheather form is dirty and contains no error to proceed*/
    if (dirty && !formErrors) {
      setCurrentStep((prevCurrentStep) => {
        let step = prevCurrentStep + 1;
        setVisitedStep(step);
        if (skipSteps && skipSteps.length > 0 && skipSteps.includes(step)) step = step + 1;
        return step;
      });
      if (completedSteps.indexOf(formName) === -1) {
        setCompletedSteps((prevCompletedStep) => [...prevCompletedStep, formName]);
      }
      //dispatch(UPDATE_FORM({ formName, updatedValue: formData[formName] }));
    }
  };

  const goBack = (skipSteps = []) => {  
    /* function to go previous step */


    setCurrentStep((prevCurrentStep) => {
     
    
      let step = prevCurrentStep - 1;
      setVisitedStep(step);
      if (skipSteps && skipSteps.length > 0 && skipSteps.includes(step)) step = step - 1;
      return step;
    });
  };

  const goBackStep = (moveToStep) => {
    /* function to go mentioned step */
    // console.log(currentStep, moveToStep);
    setCurrentStep(moveToStep);
  };

  const cancel = (redirectURL) => {
    history.push(redirectURL);
  };

  const checkStatus = (step, stepKeys) => {
    /* function to check status  */
  
    if (step == stepKeys[currentStep]) {
      return 'current';
    } else if (stepKeys?.indexOf(step) < currentStep || completedSteps.indexOf(step) != -1) {
      return 'complete';
    } else if (visitedStep == stepKeys?.indexOf(step)) {
      return 'visited';
    } else {
      return 'locked';
    }
  };
  return [currentStep, goForward, goBack, goBackStep, checkStatus, cancel];
};

export default useFormProgress;
