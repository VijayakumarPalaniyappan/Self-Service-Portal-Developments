import React from 'react';
import { Image, Input, Select } from '../../Atoms';

export const EmploymentInfo = (props) => {
  const {
    employeeId,
    hireDate,
    division,
    worksiteState,
    employmentStatus,
    workingCategory,
    workingHours,
    frequency,
    baseSalary,
    baseSalaryFrequency,
    bonus,
    bonusFrequency,
    commissions,
    commissionsFrequency,
  } = props.formData;
  const { title, titleImage } = props.content.forms[EmploymentInfo.name];

  const handleChange = (event) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    props.updateFormData(EmploymentInfo.name, event.target.name, value);
  };

  const DIVISION_OPTIONS = [
    { value: 'accounting', text: 'Accounting' },
    { value: 'hr', text: 'Human Resources' },
    { value: 'swe', text: 'Software Engineering' },
    { value: 'legal', text: 'Legal' },
  ];

  const STATE_OPTIONS = [
    { value: 'ca', text: 'California' },
    { value: 'mn', text: 'Minnesota' },
    { value: 'nj', text: 'New Jersey' },
  ];

  const EMPLOYMENT_STATUS_OPTIONS = [
    { value: 'salaried', text: 'Salaried' },
    { value: 'hourly', text: 'Hourly' },
  ];

  const WORKING_CATEGORY_OPTIONS = [
    { value: '1', text: 'Category 1' },
    { value: '2', text: 'Category 2' },
    { value: '3', text: 'Category 3' },
  ];

  const FREQUENCY_OPTIONS = [
    { value: 'weekly', text: 'Weekly' },
    { value: 'biweekly', text: 'Biweekly' },
    { value: 'monthly', text: 'Monthly' },
  ];

  return (
    <div className="employmentInfo">
      <div className="d-flex align-items-end mb-3">
        <Image filename={titleImage} />
        <h2 className="display-4 ml-4 mb-0 pb-0">{title}</h2>
      </div>
      <form>
        <div className="form-row">
          <Input
            name="employeeId"
            value={employeeId}
            label="Employee ID"
            onChange={handleChange}
            classNameWrapper="col-md-4 col-12"
            required
          />
          <Input
            name="hireDate"
            type="date"
            value={hireDate}
            label="Hire Date"
            onChange={handleChange}
            classNameWrapper="col-md-2 col-12"
            required
          />
          <Select
            name="division"
            value={division}
            label="Division"
            onChange={handleChange}
            options={DIVISION_OPTIONS}
            classNameWrapper="col-md-2 col-12"
            required
          />
          <Select
            name="worksiteState"
            value={worksiteState}
            label="Worksite State"
            onChange={handleChange}
            options={STATE_OPTIONS}
            classNameWrapper="col-md-4 col-12"
            required
          />
        </div>
        <div className="form-row">
          <Select
            name="employmentStatus"
            value={employmentStatus}
            label="Employment State"
            onChange={handleChange}
            options={EMPLOYMENT_STATUS_OPTIONS}
            classNameWrapper="col-md-4 col-12"
            required
          />
          <Select
            name="workingCategory"
            value={workingCategory}
            label="Working Category"
            onChange={handleChange}
            options={WORKING_CATEGORY_OPTIONS}
            classNameWrapper="col-md-2 col-12"
          />
          <Input
            name="workingHours"
            type="number"
            value={workingHours}
            label="Working Hours"
            onChange={handleChange}
            classNameWrapper="col-md-2 col-12"
            required
          />

          <Select
            name="frequency"
            value={frequency}
            label="Frequency"
            onChange={handleChange}
            classNameWrapper="col-md-4 col-12"
            options={FREQUENCY_OPTIONS}
            disabled={workingHours == null}
          />
        </div>
        <div className="form-row py-3">
          <h4>Salary Information</h4>
        </div>
        <div className="form-row">
          <Input
            name="baseSalary"
            value={baseSalary}
            label="Base Salary"
            onChange={handleChange}
            classNameWrapper="col-md-4 col-12"
            required
          />
          <Select
            name="baseSalaryFrequency"
            value={baseSalaryFrequency}
            label="Frequency"
            onChange={handleChange}
            classNameWrapper="col-md-4 col-12"
            options={FREQUENCY_OPTIONS}
            disabled={baseSalary == null}
          />
        </div>
        <div className="form-row">
          <Input
            name="bonus"
            value={bonus}
            label="Bonus"
            onChange={handleChange}
            classNameWrapper="col-md-4 col-12"
          />
          <Select
            name="bonusFrequency"
            value={bonusFrequency}
            label="Frequency"
            onChange={handleChange}
            classNameWrapper="col-md-4 col-12"
            options={FREQUENCY_OPTIONS}
            disabled={bonus == null}
          />
        </div>
        <div className="form-row">
          <Input
            name="commissions"
            value={commissions}
            label="Commissions"
            onChange={handleChange}
            classNameWrapper="col-md-4 col-12"
          />
          <Select
            name="commissionsFrequency"
            value={commissionsFrequency}
            label="Frequency"
            onChange={handleChange}
            classNameWrapper="col-md-4 col-12"
            options={FREQUENCY_OPTIONS}
            disabled={commissions == null}
          />
        </div>
      </form>
    </div>
  );
};
