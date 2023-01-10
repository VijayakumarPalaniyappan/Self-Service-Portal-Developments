import React from 'react';
import {  Image } from '../../Atoms';

import AddMultiple from '../../Molecules/AddMultiple/';

export const ContactInfo = (props) => {
  const { title, titleImage } = props.content.forms[ContactInfo.name];

  const ADDRESS_TYPE_OPTIONS = [
    { value: 'primary', text: 'Primary' },
    { value: 'secondary', text: 'Secondary' },
  ];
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

  const tableRowMapper = (data) => {
    return [
      data.typeOfAddress,
      `${data.lineOne}, ${data.city} ${data.state} ${data.zipCode}`,
      data.phoneNumberPrimary,
      <a href={`mailto:${data.email}`}>{data.email}</a>,
    ];
  };

  const elements = [
    [
      {
        type: 'select',
        name: 'typeOfAddress',
        label: 'Type of Address',
        placement: 'col-md-6 col-12',
        options: ADDRESS_TYPE_OPTIONS,
      },
      {
        type: 'checkbox',
        name: 'isDefault',
        label: 'Is Default',
        placement: 'col-md-3 col-12',
      },
      {
        type: 'checkbox',
        name: 'noMailingAddress',
        label: 'No Mailing Address',
        placement: 'col-md-3 col-12',
      },
    ],
    [
      {
        type: 'header',
        content: 'Mailing Address',
      },
    ],
    [
      {
        type: 'text',
        name: 'lineOne',
        label: 'Line One',
        placement: 'col-md-6 col-12',
      },
      {
        type: 'text',
        name: 'lineTwo',
        label: 'Line Two',
        placement: 'col-md-6 col-12',
      },
    ],
    [
      {
        type: 'text',
        name: 'city',
        label: 'City',
        placement: 'col-md-4 col-12',
      },
      {
        type: 'select',
        name: 'state',
        label: 'State',
        placement: 'col-md-2 col-12',
        options: STATE_OPTIONS,
      },
      {
        type: 'text',
        name: 'zipCode',
        label: 'Zip Code',
        placement: 'col-md-2 col-12',
      },
      {
        type: 'select',
        name: 'country',
        label: 'Country',
        placements: 'col-md-4 col-12',
        options: COUNTRY_OPTIONS,
      },
    ],
    [{ type: 'header', content: 'Phone and Email Information' }],
    [
      {
        type: 'text',
        name: 'phoneNumberPrimary',
        label: 'Phone Number (Primary)',
        placement: 'col-md-4 col-12',
      },
      {
        type: 'text',
        name: 'extPrimary',
        label: 'Ext',
        placement: 'col-md-2 col-12',
      },
      {
        type: 'text',
        name: 'phoneNumberSecondary',
        label: 'Phone Number (Secondary)',
        placement: 'col-md-4 col-12',
      },
      {
        type: 'text',
        name: 'extSecondary',
        label: 'Ext',
        placement: 'col-md-2 col-12',
      },
    ],
    [
      {
        type: 'text',
        name: 'faxNumber',
        label: 'Fax Number',
        placement: 'col-md-4 col-12',
      },
      {
        type: 'email',
        name: 'email',
        label: 'Email',
        placement: 'col-md-4 col-12',
      },
      {
        type: 'select',
        name: 'preferredContactMethod',
        label: 'Preferred Contact Method',
        placement: 'col-md-4 col-12',
        options: PREFERRED_CONTACT_METHOD_OPTIONS,
      },
    ],
  ];

  return (
    <div className="contactInfo">
      <div className="d-flex align-items-end mb-3">
        <Image filename={titleImage} />
        <h2 className="display-4 ml-4 mb-0 pb-0">{title}</h2>
      </div>
      <AddMultiple
        name={ContactInfo.name}
        updateFormData={props.updateFormData}
        allFormData={props.formData}
        elements={elements}
        tableRowMapper={tableRowMapper}
        tableHeaders={['Address Type', 'Mailing Address', 'Phone Number', 'Email']}
      />
    </div>
  );
};
