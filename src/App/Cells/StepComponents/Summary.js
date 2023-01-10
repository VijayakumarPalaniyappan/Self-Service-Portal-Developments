import React from "react";
import { Input } from "../../Atoms";

export const Summary = (props) => {
  const { firstName, lastName, email } = props.formData;
  const { title } = props.content.forms[Summary.name];

  const handleChange = (event) => {
    props.updateFormData(
      Summary.name,
      event.currentTarget.name,
      event.currentTarget.value
    );
  };
  return (
    <div className="Summary">
      <h3>{title}</h3>
      <form>
        <Input
          label="First Name"
          name="firstName"
          onChange={handleChange}
          value={firstName}
        />
        <Input
          label="Last Name"
          name="lastName"
          onChange={handleChange}
          value={lastName}
        />

        <Input
          label="Email Address"
          name="email"
          onChange={handleChange}
          value={email}
        />
      </form>
    </div>
  );
};
