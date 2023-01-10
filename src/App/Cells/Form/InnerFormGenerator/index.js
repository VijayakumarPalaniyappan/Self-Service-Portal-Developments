import React from 'react';
import InnerFormSelector from '../InnerFormSelector';
import '../FormGenerator/styles.css';

const InnerFormGenerator = (props) => {
const { content } = props;
const { layout = {} } = content || {};
 
  return (
    <div className="container-fluid">
      {props.showTitle && (
        <div className="row">
          <div className="col-sm-12 col-md-12 col-lg-12  py-4 mt-2 px-md-5">
            <h2 className="title-text">{props.formik.values && props.formik.values.legalEntityName}</h2>
          </div>
        </div>
      )}
      <div className="row">
        <div
          className={` col-sm-9 col-md-12  ${
            layout.formType === 'searchForm' ? 'searchFormWrapper' : 'stepFormWrapper px-md-5'
          } ${layout.formClassName || 'col-lg-9 py-5'}`}
        >
        <div>
            <InnerFormSelector            
              {...props}
              content ={props.content}
              contentData={props.contentData}
              currentStep={props.currentStep}
              formik={props.formik}
              updateFormData={props.updateFormData}
              SetContentData={props.SetContentData}
              eee={props.eee}
              data={props.data}
              maxLength={props.maxLength}
              setMaxLength={props.setMaxLength}           
              skipAndGo={props.skipAndGo}
              setSkipAndGo={props.setSkipAndGo}
              innerForm = {props.innerForm}
            
            />
            </div>
         
        </div>

      </div>
    </div>
  );
};

export default InnerFormGenerator;
