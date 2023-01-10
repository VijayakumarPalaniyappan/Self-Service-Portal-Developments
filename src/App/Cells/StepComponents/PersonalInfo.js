import React from 'react';
import { Input, Select, Image, RadioButtonGroup } from '../../Atoms';

export const PersonalInfo = (props) => {
  const {
    personalTitle,
    firstName,
    middleName,
    lastName,
    suffix,
    gender,
    birthDate,
    ssn,
    maritalStatus,
    nationality,
    profession,
  } = props.formData;
  const { title } = props.content.forms[PersonalInfo.name];

  const handleChange = (event) => {
    props.updateFormData(PersonalInfo.name, event.target.name, event.target.value);
  };

    const keyDate = new Date().getTime();


  const TITLE_OPTIONS = [
    { value: 'mr', text: 'Mr.' },
    { value: 'ms', text: 'Ms.' },
    { value: 'mrs', text: 'Mrs.' },
    { value: 'dr', text: 'Dr.' },
  ];

  const GENDER_OPTIONS = [
    { label: 'Male', value: 'male', icon: ['fas', 'male'] },
    { label: 'Female', value: 'female', icon: ['fas', 'female'] },
  ];

  const MARITAL_STATUS_OPTIONS = [
    { value: 'single', text: 'Single' },
    { value: 'married', text: 'Married' },
    { value: 'divorced', text: 'Divorced' },
    { value: 'civilUnion', text: 'Civil Union' },
  ];

  const NATIONALITY_OPTIONS = [
    { value: 'usa', text: 'USA' },
    { value: 'can', text: 'Canada' },
    { value: 'mx', text: 'Mexico' },
    { value: 'cn', text: 'China' },
    { value: 'uk', text: 'United Kingdom' },
  ];

  return (
    <div className="personalInfo">
      <div className="d-flex align-items-end pb-3">
        <Image filename="icon_personal_information.png" />
        <h2 className="display-4 ml-4 mb-0 pb-0">{title}</h2>
      </div>
      <form>
        <div className="form-row pb-3">
          <div className="col-12 col-md-2">
            <Select
              name="personalTitle"
              onChange={handleChange}
              value={personalTitle}
              label="Title"
              options={TITLE_OPTIONS}
            />
          </div>
          <div className="col-12 col-md-4">
            <Input
              name="firstName"
              onChange={handleChange}
              value={firstName}
              label="First Name"
              required
            />
          </div>
          <div className="col-12 col-md-2">
            <Input
              name="middleName"
              onChange={handleChange}
              value={middleName}
              label="Middle Name"
            />
          </div>
          <div className="col-12 col-md-4">
            <Input
              name="lastName"
              onChange={handleChange}
              value={lastName}
              label="Last Name"
              required
            />
          </div>
        </div>
        <div className="form-row pb-3 d-flex align-items-end">
          <div className="col-12 col-md-2">
            <Input name="suffix" onChange={handleChange} value={suffix} label="Suffix" />
          </div>
          <div className="col-12 col-md-4">
            <RadioButtonGroup
              key={keyDate}
              name="gender"
              inputs={GENDER_OPTIONS}
              onChange={handleChange}
              value={gender}
              required
            />
          </div>
          <div className="col-12 col-md-2">
            <Input
              name="birthDate"
              onChange={handleChange}
              value={birthDate}
              label="Birth Date"
              type="date"
            />
          </div>
          <div className="col-12 col-md-4">
            <Input name="ssn" onChange={handleChange} value={ssn} label="SSN" />
          </div>
        </div>
        <div className="form-row pb-3">
          <div className="col-12 col-md-2">
            <Select
              name="maritalStatus"
              onChange={handleChange}
              value={maritalStatus}
              label="Marital Status"
              options={MARITAL_STATUS_OPTIONS}
            />
          </div>
          <div className="col-12 col-md-4">
            <Select
              name="nationality"
              onChange={handleChange}
              value={nationality}
              label="Nationality"
              options={NATIONALITY_OPTIONS}
            />
          </div>
          <div className="col-12 col-md-2">
            <Input
              name="profession"
              onChange={handleChange}
              value={profession}
              label="Profession"
            />
          </div>
        </div>
      </form>
    </div>
  );
};
