import React from 'react';
import DropperUpload from '../../Atoms/DropperUpload';
import { Form, Formik } from 'formik';
import { array, object } from 'yup';
import './styles.css';
import Button from '../../Atoms/Button/index';
const FileUpload = (props) => {

  const {  config={} } = props.element || {};
  const { processButton  } = config;

  return (
    <div className="row">
      <div className="col-12">
        <Formik
          initialValues={{ files: [] }}
          validationSchema={object({
            files: array(
              object({
                errors: array().max(
                  0,
                  (config.uploadErrorMessage)
                ),
              })
            ),
          })}
          onSubmit={(values) => {
           console.log('values', values);
            props.parentSubmit &&   props.parentSubmit(values);
            return new Promise((res) => res);
          }}
        >
          {({ values, errors, isValid, isSubmitting }) => (
            <Form>
              <div className="container formUploadWrapper">
                <DropperUpload  {...props} name="files" />

                <div className="row py-5">
                  <div className="col-12">
                    <Button
                      className=""
                      rounded
                      type="submit"
                      outline="true"
                      disabled={!isValid || isSubmitting}
                    >
                      {processButton.label}
                    </Button>
                  </div>
                </div>
                {/* { <div className="row">
                <div className="col-12">
                <pre>{JSON.stringify({ values, errors }, null, 4)}</pre>
                </div>
                </div> } */}
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};
export default FileUpload;
