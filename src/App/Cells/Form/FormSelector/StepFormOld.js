import React from 'react';
import { useStore, useSelector } from 'react-redux';
import { Button } from '../../../Atoms';
import Loader from '../../../Atoms/Loader';

function StepForm(props) {
  const store = useStore();
  const { isSubmitLoading, isSubmissionReceived, loading, ...rest } = useSelector(
    (storeState) => storeState.entities.response
  );
  const { contentData, handleSubmit, currentStep } = props;
  const { formData, goForward, goBack, steps, stepKeys, loadingCheck } = contentData;
  const isFirst = currentStep === 0;
  const isLast = currentStep === stepKeys.length - 1;

  if (isSubmitLoading || loadingCheck) {
    return <Loader loading={isSubmitLoading || loadingCheck} />;
  }
  if (isSubmissionReceived) {
    return (
      <div className="App">
        <h1>Thanks for your submission!</h1>
        <pre style={{ textAlign: 'left' }}>{JSON.stringify(contentData.formData, null, 2)}</pre>
      </div>
    );
  }

  return (
    <React.Fragment>
      <div className="row">
        <div className="col-12">
          {steps[stepKeys[currentStep]] && steps[stepKeys[currentStep]][0]}
        </div>
      </div>
      {steps[stepKeys[currentStep]] && (
        <div className="row my-4 text-center">
          <div className="col-sm-12 col-md-3  col-lg-3 col-xl-2 py-2 ">
            {!isFirst && (
              <Button className="w-100" rounded onClick={() => goBack()}>
                Go Back
              </Button>
            )}
          </div>
          <div className=" col-sm-12 offset-md-3 col-md-3 offset-lg-3 col-lg-3 offset-xl-6 col-xl-2 py-2">
            <Button className="w-100" rounded outline>
              Cancel
            </Button>
          </div>
          <div className="col-sm-12 col-md-3 col-lg-3 col-xl-2 py-2">
            <Button
              className="w-100"
              rounded
              type={isLast ? 'submit' : 'button'}
              onClick={(e) => {
                e.preventDefault();

                if (isLast) {
                  handleSubmit(stepKeys[currentStep], formData);
                } else {
                  goForward(stepKeys[currentStep], formData);
                }
              }}
            >
              {isLast ? 'Submit' : 'Next'}
            </Button>
          </div>
        </div>
      )}
      {/* <div>
        Step {currentStep + 1} of {stepKeys.length}
      </div> */}
    </React.Fragment>
  );
}

export default StepForm;
