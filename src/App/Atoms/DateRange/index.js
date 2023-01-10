import React from 'react';
import PropTypes from 'prop-types';

import Input from '../Input/';

const DateRange = (props) => {
  const {
    fromId,
    toId,
    fromName,
    toName,
    fromLabel,
    toLabel,
    fromValue,
    toValue,
    onChange,
    className,
    hidden,
    fromReadOnly,
    toReadOnly,
    ...rest
  } = props;

  const handleChange = (event) => {
    onChange && onChange(event);
  };

  return (
    <div className={className} {...rest}>
      <div className="row d-flex align-items-center " hidden={hidden}>
        <Input
          id={fromId || fromName}
          label={fromLabel}
          classNameWrapper="col-12 col-md-5"
          value={fromValue}
          onChange={handleChange}
          type="date"
          readOnly={fromReadOnly}
        />
        <p className="mb-3 col-12 col-md-1 text-center">to</p>
        <Input
          id={toId || toName}
          label={toLabel}
          classNameWrapper="col-12 col-md-5"
          value={toValue}
          onChange={handleChange}
          type="date"
          readOnly={toReadOnly}
        />
      </div>
    </div>
  );
};
DateRange.propTypes = {
  fromId: PropTypes.string,
  toId: PropTypes.string,
  fromName: PropTypes.string,
  toName: PropTypes.string,
  fromValue: PropTypes.string,
  toValue: PropTypes.string,
  onChange: PropTypes.func,
  className: PropTypes.string,
};

export default DateRange;
