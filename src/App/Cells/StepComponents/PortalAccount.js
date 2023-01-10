import React from 'react';
import { Image, Input, Select } from '../../Atoms';

export const PortalAccount = (props) => {
  const { userName, password, email, preferredLanguage } = props.formData;
  const { title, titleImage } = props.content.forms[PortalAccount.name];

  const handleChange = (event) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    props.updateFormData(PortalAccount.name, event.target.name, value);
  };

  return (
    <div className="portalAccount">
      <div className="d-flex align-items-end mb-3">
        <Image filename={titleImage} />
        <h2 className="display-4 ml-4 mb-0 pb-0">{title}</h2>
      </div>
      <form>
        <div className="form-row">
          <Input
            name="userName"
            value={userName}
            label="User Name"
            onChange={handleChange}
            classNameWrapper="col-md-3 col-12"
            required
          />
          <Input
            name="password"
            value={password}
            type="password"
            label="Password"
            onChange={handleChange}
            classNameWrapper="col-md-3 col-12"
            required
          />
        </div>
        <div className="form-row">
          <Input
            name="email"
            value={email}
            label="Email"
            onChange={handleChange}
            classNameWrapper="col-md-3 col-12"
            required
          />
          <Select
            name="preferredLanguage"
            value={preferredLanguage}
            label="Preferred Language"
            onChange={handleChange}
            classNameWrapper="col-md-3 col-12"
          />
        </div>
      </form>
    </div>
  );
};
