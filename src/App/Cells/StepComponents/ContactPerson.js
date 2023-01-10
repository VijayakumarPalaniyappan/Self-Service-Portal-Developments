import React from 'react';
import { Input, Image, Select, Checkbox } from '../../Atoms';

export const ContactPerson = (props) => {
  const {
    contactName,
    relationToEmployee,
    existingEmail,
    createNewAddress,
    lineOne,
    lineTwo,
    city,
    state,
    zipCode,
    country,
    phoneNumberPrimary,
    extPrimary,
    phoneNumberSecondary,
    extSecondary,
    faxNumber,
    emailNew,
    preferredContactMethod,
  } = props.formData;
  const { title, titleImage } = props.content.forms[ContactPerson.name];

  const handleChange = (event) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    props.updateFormData(ContactPerson.name, event.target.name, value);
  };


  const STATE_OPTIONS = [
    { value: 'ca', text: 'California' },
    { value: 'ak', text: 'Arkansas' },
    { value: 'ga', text: 'Georgia' },
    { value: 'mn', text: 'Minnesota' },
    { value: 'ny', text: 'New York' },
    { value: 'nv', text: 'Nevada' },
    { value: 'wa', text: 'Washington' },
  ];
  const COUNTRY_OPTIONS = [
    { value: 'usa', text: 'United States' },
    { value: 'can', text: 'Canada' },
    { value: 'mex', text: 'Mexico' },
  ];

  const PREFERRED_CONTACT_METHOD_OPTIONS = [
    { value: 'phone', text: 'Phone' },
    { value: 'fax', text: 'Fax' },
    { value: 'email', text: 'Email' },
  ];

  return (
    <div className="contactPerson">
      <div className="d-flex align-items-end mb-3">
        <Image filename={titleImage} />
        <h2 className="display-4 ml-4 mb-0 pb-0">{title}</h2>
      </div>
      <form>
        <div className="form-row">
          <Input
            label="Contact Name"
            name="contactName"
            onChange={handleChange}
            value={contactName}
            classNameWrapper="col-md-5 col-12"
            required
          />
          <Input
            label="Relation to Employee"
            name="relationToEmployee"
            onChange={handleChange}
            value={relationToEmployee}
            classNameWrapper="col-md-5 col-12"
          />
        </div>
        <div className="form-row d-flex align-items-center">
          <Select
            name="existingEmail"
            value={existingEmail}
            label="Select an Existing Email"
            onChange={handleChange}
            classNameWrapper="col-md-5 col-12"
            required
          />
          <Checkbox
            name="createNewAddress"
            checked={createNewAddress}
            label="Create New Address"
            onChange={handleChange}
            classNameWrapper="col-md-5 col-12"
          />
        </div>
        {createNewAddress && [
          <div className="form-row py-3">
            <h4>Mailing Address</h4>
          </div>,
          <div className="form-row">
            <Input
              name="lineOne"
              onChange={handleChange}
              value={lineOne}
              label="Line 1"
              classNameWrapper="col-md-6 col-12"
              required
            />
            <Input
              name="lineTwo"
              onChange={handleChange}
              value={lineTwo}
              label="Line 2"
              classNameWrapper="col-md-6 col-12"
            />
          </div>,
          <div className="form-row">
            <Input
              name="city"
              value={city}
              onChange={handleChange}
              label="City"
              classNameWrapper="col-md-4 col-12"
              required
            />
            <Select
              name="state"
              value={state}
              label="State"
              onChange={handleChange}
              options={STATE_OPTIONS}
              classNameWrapper="col-md-2 col-12"
              required
            />
            <Input
              name="zipCode"
              value={zipCode}
              onChange={handleChange}
              label="Zip Code"
              classNameWrapper="col-md-2 col-12"
              type="number"
              required
            />
            <Select
              name="country"
              value={country}
              label="Country"
              onChange={handleChange}
              options={COUNTRY_OPTIONS}
              classNameWrapper="col-md-4 col-12"
              required
            />
          </div>,
          <div className="form-row py-3">
            <h4>Phone and Email Information</h4>
          </div>,
          <div className="form-row">
            <Input
              name="phoneNumberPrimary"
              value={phoneNumberPrimary}
              label="Phone Number (Primary)"
              onChange={handleChange}
              classNameWrapper="col-md-4 col-12"
            />
            <Input
              name="extPrimary"
              value={extPrimary}
              label="Ext"
              onChange={handleChange}
              classNameWrapper="col-md-2 col-12"
            />
            <Input
              name="phoneNumberSecondary"
              value={phoneNumberSecondary}
              label="Phone Number (Secondary)"
              onChange={handleChange}
              classNameWrapper="col-md-4 col-12"
            />
            <Input
              name="extSecondary"
              value={extSecondary}
              label="Ext"
              onChange={handleChange}
              classNameWrapper="col-md-2 col-12"
            />
          </div>,
          <div className="form-row">
            <Input
              name="faxNumber"
              value={faxNumber}
              label="Fax Number"
              onChange={handleChange}
              classNameWrapper="col-md-4 col-12"
            />
            <Input
              name="emailNew"
              value={emailNew}
              label="Email"
              onChange={handleChange}
              classNameWrapper="col-md-4 col-12"
            />
            <Select
              name="preferredContactMethod"
              value={preferredContactMethod}
              label="Preferred Contact Method"
              onChange={handleChange}
              classNameWrapper="col-md-4 col-12"
              options={PREFERRED_CONTACT_METHOD_OPTIONS}
            />
          </div>,
        ]}
      </form>
    </div>
  );
};
