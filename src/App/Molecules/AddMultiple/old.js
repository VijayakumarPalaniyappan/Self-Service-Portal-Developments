import React, { useState } from 'react';
import PropTypes from 'prop-types';
import './styles.css';

import { FormPanel, Table, Button, Icon } from '../../Atoms';
import Elementor from '../../Utils/Elementer/';

const AddMultiple = (props) => {
  const {
    name,
    updateFormData,
    elements,
    allFormData,
    tableRowMapper,
    tableHeaders,
    title,
  } = props;

  const [counter, setCounter] = useState(0);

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
    Object.keys(allFormData).length === 0 ? steps.ADD_INITIAL : steps.VIEW_ALL
  );

  /** The key of the current form being edited */
  const [formKey, setFormKey] = useState('');

  const [formData, setFormData] = useState({});

  const handleChange = (event) => {
    const copy = { ...formData };
    copy[event.target.name] =
      event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    setFormData(copy);
  };

  const saveAdditionalRecord = () => {
    const key = 'record' + counter;
    updateFormData(name, key, formData);
    setCounter(counter + 1);
    setFormData({});
    setStep(steps.VIEW_ALL);
  };

  const addRecord = () => {
    setFormData({});
    setStep(steps.ADD_ADDITIONAL);
  };

  const deleteRecord = (key) => {
    if (Object.keys(allFormData).length === 1) {
      setFormData({});
      setStep(steps.ADD_INITIAL);
    }
    updateFormData(name, key, null, true);
  };

  const editRecord = (theKey) => {
    setFormKey(theKey);
    setStep(steps.EDIT_RECORD);
    setFormData({ ...allFormData[theKey] });
  };

  const saveEditedRecord = () => {
    updateFormData(name, formKey, formData);
    setStep(steps.VIEW_ALL);
    setCounter(counter + 1);
  };

  const cancelEditRecord = () => {
    setFormData({});
    setStep(steps.VIEW_ALL);
  };

  const renderForm = () => {
    const rows = elements.map((row) => {
      return row.map((ele) => {
        return (
          <div className={ele.placement} key={ele.name}>
            <Elementor formData={formData} handleChange={handleChange} element={ele} />
          </div>
        );
      });
    });
    return (
      <form className="container-fluid">
        {rows.map((row, rowIndex) => (
          <div className="row" key={rowIndex}>
            {row}
          </div>
        ))}
      </form>
    );
  };

  const renderTable = () => {
    const tableRows = Object.keys(allFormData).map((rowKey) => {
      const row = tableRowMapper(allFormData[rowKey]);
      if (row) {
        row.push(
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
        );
        return row;
      }
    });
    const headersWithAction = [...tableHeaders, 'Actions'];
    return <Table headers={headersWithAction} body={tableRows} />;
  };

  const renderButtons = () => {
    switch (step) {
      default:
        return null;
      case steps.VIEW_ALL:
        return (
          <Button onClick={addRecord} rounded outline>
            <Icon icon={['fas', 'plus']} /> New Contact Information
          </Button>
        );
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
              <FormPanel header={'Add ' + title}>
                {renderForm()}
                <Button onClick={saveAdditionalRecord} rounded outline>
                  Save
                </Button>
                <Button onClick={cancelEditRecord} rounded outline>
                  Cancel
                </Button>
              </FormPanel>
            );
          case steps.EDIT_RECORD:
            return (
              <FormPanel header={'Edit ' + title}>
                {renderForm()}
                <Button onClick={saveEditedRecord} rounded outline>
                  Save
                </Button>
                <Button onClick={cancelEditRecord} rounded outline>
                  Cancel
                </Button>
              </FormPanel>
            );
        }
      })()}
      <div className="row p-5">{renderButtons()}</div>
    </div>
  );
};
AddMultiple.propTypes = {
  elements: PropTypes.array,
  allFormData: PropTypes.object,
  updateFormData: PropTypes.func,
  tableRowMapper: PropTypes.func,
  tableHeaders: PropTypes.arrayOf(PropTypes.string),
};
AddMultiple.defaultProps = {
  elements: {},
  allFormData: {},
  tableHeaders: [],
  setAllFormData: () => {},
  tableRowMapper: () => {},
};

export default AddMultiple;
