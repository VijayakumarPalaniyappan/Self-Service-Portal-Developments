import React from 'react';
import PropTypes from 'prop-types';
import './styles.css';

const FormPanel = (props) => {
  const { header, footer, children, ...rest } = props;
  return (
    <div className="formPanel card" {...rest}>
      {header && <p className="formPanelHeader card-header">{header}</p>}
      <div className="card-body">{children}</div>
      {footer && <p className="card-footer">{footer}</p>}
    </div>
  );
};
FormPanel.propTypes = {
  header: PropTypes.string,
};

export default FormPanel;
