import React from 'react';
import './styles.css';

const StatusBadge = (props) => {
  const { children, className, text, ...rest } = props;

  return (
    <span className={'statusBadge py-1 px-2 ' + className} {...rest}>
      {text}
    </span>
  );
};

export default StatusBadge;
