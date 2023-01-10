import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import './styles.css';
import { FormPanel, Table, Button, Icon } from '../../Atoms';
import Elementor from '../../Cells/Form/Elementor';
import { validationTriggered } from '../../../Store/Slices/Entities/response/index';
import { useDispatch } from 'react-redux';

const InnerFormAddMultiple = (props) => {
  const {
    name,
    elements,
    //allFormData,
    tableRowMapper,
    tableHeaders,
    formik,
    eee,
    maxAdds,
    content,
    multiConfig = {},
    formName,
    innerFormName
  } = props;
  const dispatch = useDispatch();
  const [counter, setCounter] = useState(
    formik.values &&  formik.values[name]  && formik.values[name][innerFormName] && formik.values[name][innerFormName].length > 0
      ? formik.values[name][innerFormName].length - 1
      : 0
  );
  const [useConter, setUseCounter] = useState(true);
  const [editKey, setEditKey] = useState(0);
  const skeletonData = { ...eee.nameValuePairs[name][innerFormName][0] };

  useEffect(() => {
      setCounter(
      formik.values[name][innerFormName] && formik.values[name][innerFormName].length > 0 ? formik.values[name][innerFormName].length - 1 : 0
    );
    // SetContent(() => require(`./Content/${currentLanguage}.json`));
  }, [formik.values]);

  /**
   * The screen can be in one of four states: adding the initial, viewing all records in table view,
   * adding an additional record, or editing an existing record
   */
  const steps = {
    ADD_INITIAL: 'addInitial',
    VIEW_ALL: 'viewAll',
    ADD_ADDITIONAL: 'addAdditional',
    EDIT_RECORD: 'editRecord',
  };

  const [step, setStep] = useState(
    (content.forms[innerFormName] && content.forms[innerFormName].skipAddInitial &&
      formik.values && formik.values[name][innerFormName] && formik.values[name][innerFormName].length > 0 ) ||
      (formik.values &&
        formik.values[name][innerFormName] &&
        formik.values[name][innerFormName].length > 0 &&
        formik.touched[name] &&
        formik.touched[name][innerFormName] &&       
        Object.keys(formik.touched[name][innerFormName]).length > 0)
      ? steps.VIEW_ALL
      : steps.ADD_INITIAL
  );
  /** The key of the current form being edited */

  const handleChange = (event) => {};
  /** Function for saving record when it have no error */
  const saveAdditionalRecord = () => {
    let tempTouched = { ...formik.touched[name][innerFormName] };
    for (let field in formik.errors[name][innerFormName]) {
      if (Array.isArray(formik.errors[name][innerFormName])) {
        for (let fieldUnit in formik.errors[name][innerFormName][field]) {
          tempTouched = { ...tempTouched, [field]: { ...tempTouched[field], [fieldUnit]: true } };
        }
      }
    }
     formik.setTouched({
      ...formik.touched,
      [formName] : {
        ...formik.touched[formName],
        [innerFormName] : tempTouched

      }
    })
    if (formik.dirty && !formik.errors[name][innerFormName]) {
      setStep(steps.VIEW_ALL);
    }
  };
  /** Function for adding records when there is no error */
  const addRecord = () => {
    props.setSkipAndGo((prevSkipAndGo) => {
      if (!prevSkipAndGo.includes(formName)) {
        prevSkipAndGo.push(formName);
        dispatch(validationTriggered());
      }
      return prevSkipAndGo;
    });

    if (content.forms[innerFormName] && content.forms[innerFormName].skipAddInitial === false || 
      (formik.touched[formName] && Object.keys(formik.touched[formName]).length > 0) ){
      let formikValues = formik.values[name][innerFormName].concat(skeletonData);
    //  let InnerFormValues = { ...formik.values[name] : };


                
          formik.setValues({
            ...formik.values,
            [formName] : {
              ...formik.values[formName],
              [innerFormName] : [...formikValues]
 
            }
          })
          .then(() => {
            setCounter((counter) => counter + 1);
            setUseCounter(true);
          });

    }
    setStep(steps.ADD_ADDITIONAL);
  };
  /** Function for deleting */
  const deleteRecord = (key) => {
    // console.log('formik.values[name][innerFormName].length', formik.values[name][innerFormName].length);
    let formikValues = formik.values[name][innerFormName];
    formikValues.splice(key, 1);
    if (counter === 0) formikValues.push(skeletonData);
    formik.setValues({
      ...formik.values,
      [formName] : {
        ...formik.values[formName],
        [innerFormName] : [...formikValues]

      }
    })
    // console.log('formik.values[name][innerFormName].length', formik.values[name][innerFormName].length);
    if (counter !== 0) setCounter((counter) => counter - 1);

    if (counter === 0) {
      setEditKey(0);
      setUseCounter(false);
      if (content.forms[innerFormName] && content.forms[innerFormName].skipAddInitial ){ 
        formik.touched[formName] = {};
        formik.errors = {};
        setStep(steps.VIEW_ALL) ;
      } else {
        setStep(steps.ADD_INITIAL);
      } 
    }
  };

  const editRecord = (theKey) => {
    setStep(steps.EDIT_RECORD);
    setEditKey(theKey);
    setUseCounter(false);
    //setFormData({ ...formik.values[name][innerFormName][theKey] });
  };

  const saveEditedRecord = () => {
    let tempTouched = { ...formik.touched[name][innerFormName] };
    for (let field in formik.errors[name][innerFormName]) {
      if (Array.isArray(formik.errors[name][innerFormName])) {
        for (let fieldUnit in formik.errors[name][innerFormName][field]) {
          tempTouched = { ...tempTouched, [field]: { ...tempTouched[field], [fieldUnit]: true } };
        }
      }
    }
    formik.setTouched({
      ...formik.touched,
      [formName] : {
        ...formik.touched[formName],
        [innerFormName] : tempTouched

      }
    })
    if (formik.dirty && !formik.errors[name][innerFormName]) {
      setStep(steps.VIEW_ALL);
    }
  };

  const cancelEditRecord = (key) => {
    //setFormData({});
    setStep(steps.VIEW_ALL);
  };

  const cancelAdditionalRecord = () => {
    // let currentRecord= formik.values[name][innerFormName][key]
    // console.log('formik.values[name][innerFormName].length', formik.values[name][innerFormName].length);
    let formikValues = formik.values[name][innerFormName];
    formikValues.splice(counter, 1);
    if (counter === 0) formikValues.push(skeletonData);
  

    formik.setValues({
      ...formik.values,
      [formName] : {
        ...formik.values[formName],
        [innerFormName] : [...formikValues]

      }
    })
    
    // console.log('formik.values[name][innerFormName].length', formik.values[name][innerFormName].length);
    if (counter !== 0) setCounter((counter) => counter - 1);
    setStep(steps.VIEW_ALL);
  };

  /** Function for render form using Elementor component and display error */
  const renderForm = () => {
    const rows = elements.map((row) => {
      return row.map((ele) => {
        if (ele.display) {
          if (formik.values[formName][counter][ele.display]) {
            return null;
          }
        }
        return (
          <div
            key={ele.name + 'Multiple' + counter}
            className={ele.placement ? `col-12 ${ele.placement}` : 'col-12'}
          >
            <Elementor
              element={ele}
              counter={counter}
              handleChange={handleChange}
              useConter={useConter}
              editKey={editKey}
              {...props}
            />
              { props.formik.errors && props.formik.errors[name] && props.formik.errors[name][innerFormName] &&
            props.formik.errors[name][innerFormName] [counter] &&
            props.formik.errors[name][innerFormName] [counter][ele.name] &&
             props.formik.touched[name] &&
            props.formik.touched[name][innerFormName]  &&
            props.formik.touched[name][innerFormName] [counter] &&
            props.formik.touched[name][innerFormName] [counter][ele.name] ? (
              <div>{props.formik.errors[name][innerFormName] [counter][ele.name]}</div>
            ) : null}
      
          </div>
        );
      });
    });

    return (
      <div className="container-fluid">
        {rows.map((row, rowIndex) => {
          row = row.filter((item) => item);
          return (
            row.length > 0 && (
              <div className="row  py-3" key={rowIndex}>
                {row}
              </div>
            )
          );
        })}
      </div>
    );
  };

  const renderTable = () => {
    if ((formik.touched[name][innerFormName] && Object.keys(formik.touched[name][innerFormName]).length > 0 ) || (content.forms[innerFormName] && content.forms[innerFormName].viewConentOnly)) {
      let tableRows = Object.keys(formik.values[name][innerFormName]).map((rowKey) => {
        const row = tableRowMapper(formik.values[name][innerFormName][rowKey]);
        if (row && rowKey <= counter) {
          if ('hideActions' in content.layout ? !content.layout.hideActions : true) {
            row.push({
              className: 'd-none d-sm-table-cell',
              value: (
                <span>
                  <Icon
                    icon={['fas', 'pen']}
                    onClick={() => editRecord(rowKey)}
                    className="action mr-2"
                  />
                  <Icon
                    icon={['fas', 'trash-alt']}
                    onClick={() => deleteRecord(rowKey)}
                    className="action"
                  />
                </span>
              ),
            });
          }
          return row;
        } else {
          return '';
        }
      });
      tableRows = tableRows.filter((value) => value);
      let headersWithAction = [...tableHeaders];
      if ('hideActions' in content.layout ? !content.layout.hideActions : true) {
        headersWithAction = [
          ...tableHeaders,
          {
            value: 'Actions',
            config: {
              className: 'd-none d-sm-table-cell',
            },
          },
        ];
      }
      return (
        <Table headers={headersWithAction} className={'table-mobile-border'} body={tableRows} />
      );
    }
  };
  /** Depending on maxAdds render button wih show New Contact Information */
  const renderButtons = () => {
    switch (step) {
      default:
        return null;
      case steps.VIEW_ALL:
        return counter + 1 < maxAdds &&
          ('hideAddNewBotton' in content.layout ? !content.layout.hideAddNewBotton : true) ? (
          <>
            <div className={'d-none d-sm-block'}>
              <Button onClick={addRecord} rounded outline>
                <Icon icon={['fas', 'plus']} /> {multiConfig.addButtonLabel || ''}
              </Button>{' '}
            </div>{' '}
          </>
        ) : null;
      case steps.ADD_INITIAL:
        return (
          <Button onClick={saveAdditionalRecord} rounded outline>
            Save
          </Button>
        );
    }
  };

  return (
    <div className="addMultiple container-fluid py-5">
      {(() => {
        switch (step) {
          default:
            return <p></p>;
          case steps.ADD_INITIAL:
            return renderForm();
          case steps.VIEW_ALL:
            return renderTable();
          case steps.ADD_ADDITIONAL:
            return (
              <FormPanel header={multiConfig.addButtonLabel || ''}>
                {renderForm()}
                <Button onClick={saveAdditionalRecord} rounded outline>
                  Save
                </Button>
                <Button className={`ml-3`} onClick={cancelAdditionalRecord} rounded outline>
                  Cancel
                </Button>
              </FormPanel>
            );
          case steps.EDIT_RECORD:
            return (
              <FormPanel header={multiConfig.editButtonLabel || ''}>
                {renderForm()}
                <Button onClick={saveEditedRecord} rounded outline>
                  Save
                </Button>
                <Button className={`ml-3`} onClick={cancelEditRecord} rounded outline>
                  Cancel
                </Button>
              </FormPanel>
            );
        }
      })()}
      <div className="d-flex justify-content-center justify-content-md-start">
        {renderButtons()}
      </div>
    </div>
  );
};


InnerFormAddMultiple.propTypes = {
  elements: PropTypes.array,
  allFormData: PropTypes.array,
  updateFormData: PropTypes.func,
  tableRowMapper: PropTypes.func,
  tableHeaders: PropTypes.arrayOf(PropTypes.string),
};
InnerFormAddMultiple.defaultProps = {
  elements: {},
  allFormData: [],
  tableHeaders: [],
  setAllFormData: () => {},
  tableRowMapper: () => {},
};

export default InnerFormAddMultiple;

