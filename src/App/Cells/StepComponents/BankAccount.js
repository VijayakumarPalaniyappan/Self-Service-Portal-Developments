import React from 'react';
import { Image, Input, Select } from '../../Atoms';

export const BankAccount = (props) => {
  const {
    bankName,
    accountType,
    accountNumber,
    routingNumber,
    lineOne,
    lineTwo,
    city,
    state,
    zipCode,
    country,
  } = props.formData;
  const { title, titleImage } = props.content.forms[BankAccount.name];

  const ACCOUNT_TYPE_OPTIONS = [
    { value: 'checking', text: 'Checking' },
    { value: 'saving', text: 'Saving' },
    { value: 'investing', text: 'Investment' },
  ];

  const handleChange = (event) => {
    props.updateFormData(BankAccount.name, event.target.name, event.target.value);
  };

  return (
    <div className="bankAccount">
      <div className="d-flex align-items-end mb-3">
        <Image filename={titleImage} />
        <h2 className="display-4 ml-4 mb-0 pb-0">{title}</h2>
      </div>
      <form>
        <div className="form-row">
          <Input
            name="bankName"
            value={bankName}
            label="Bank Name"
            onChange={handleChange}
            classNameWrapper="col-12 col-md-6"
            required
          />
          <Select
            name="accountType"
            value={accountType}
            label="Account Type"
            onChange={handleChange}
            classNameWrapper="col-12 col-md-6"
            options={ACCOUNT_TYPE_OPTIONS}
          />
        </div>
        <div className="form-row">
          <Input
            name="accountNumber"
            value={accountNumber}
            label="Account Number"
            onChange={handleChange}
            classNameWrapper="col-12 col-md-6"
            required
          />
          <Input
            name="routingNumber"
            value={routingNumber}
            label="Routing Number"
            onChange={handleChange}
            classNameWrapper="col-12 col-md-6"
            required
          />
        </div>
        <div className="form-row py-3">
          <h4>Bank Address</h4>
        </div>
        <div className="form-row pb-3">
          <Input
            name="lineOne"
            value={lineOne}
            label="Line 1"
            onChange={handleChange}
            classNameWrapper="col-12 col-md-6"
            required
          />
          <Input
            name="lineTwo"
            value={lineTwo}
            label="Line 2"
            onChange={handleChange}
            classNameWrapper="col-12 col-md-6"
            required
          />
        </div>
        <div className="form-row pb-3">
          <Input
            name="city"
            value={city}
            label="City"
            onChange={handleChange}
            classNameWrapper="col-12 col-md-4"
            required
          />
          <Select
            name="state"
            value={state}
            label="State"
            onChange={handleChange}
            classNameWrapper="col-12 col-md-2"
            required
          />
          <Input
            name="zipCode"
            value={zipCode}
            label="Zip Code"
            onChange={handleChange}
            classNameWrapper="col-12 col-md-2"
            required
          />
          <Select
            name="country"
            value={country}
            label="Country"
            onChange={handleChange}
            classNameWrapper="col-12 col-md-4"
            required
          />
        </div>
      </form>
    </div>
  );
};
