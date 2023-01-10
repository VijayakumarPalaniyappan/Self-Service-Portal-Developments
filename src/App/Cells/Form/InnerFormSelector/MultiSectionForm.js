import React from 'react';
import { Button } from '../../../Atoms';

function MultiSectionForm(props) {
  const { handleSubmit, currentStep, content, formData, steps, stepKeys } = props;
 

  return (
    <React.Fragment>
      <div className="row">
        <div className="col-12">
          {steps &&
            Object.keys(steps).length > 0 &&
            Object.keys(steps).map((item) => <>{steps[item][0]}</>)}
        </div>
        {('hideAddNewBotton' in content.layout ? !content.layout.hideAddNewBotton : true) ? (
          <div className="col-sm-12 col-md-3 col-lg-3 col-xl-2 py-2">
            <Button
              className="w-100"
              rounded
              type={'submit'}
              onClick={(e) => {
                e.preventDefault();
               props.add && props.addRecord   && props.addRecord(props.headerElementsLength);
              }}
            >
              {'Submit'}
            </Button>
          </div>
        ) : null}
      </div>
    </React.Fragment>
  );
}

export default MultiSectionForm;