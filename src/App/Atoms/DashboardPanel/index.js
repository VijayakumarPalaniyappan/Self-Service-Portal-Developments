import React from 'react';
import PropTypes from 'prop-types';
import './styles.css';

const DashboardPanel = (props) => {
  const { header, children, className, ...rest } = props;

  return (
    <div className={'portalPanel ' + className} {...rest}>
      {header && <div className="header px-3 py-4">{header}</div>}
      <div className="p-3">{children}</div>
    </div>
  );
};
DashboardPanel.propTypes = {
  header: PropTypes.oneOf([PropTypes.element, PropTypes.string]),
  children: PropTypes.element,
  className: PropTypes.string,
};
DashboardPanel.defaultProps = {
  className: '',
};

export default DashboardPanel;
