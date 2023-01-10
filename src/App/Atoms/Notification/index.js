import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import './styles.css';
import { Icon } from '../../Atoms';

const Notification = (props) => {
  let { element } = props;
  let notificationObj = {};
  if (props.value || element.value) {
    notificationObj['data-count'] = props.value || element.value;
  }
  return (
    <span className="fa-stack  notification_fa_stack fa-1x" {...notificationObj}>
      <Icon icon={['fa', 'circle']} className="fa-stack-2x notification_circle_icon" />
      <Icon icon={['fa', 'bell']} className="fa-stack-1x fa-inverse" />
    </span>
  );
};
Notification.propTypes = {
  id: PropTypes.string,
  name: PropTypes.string,
};
Notification.defaultProps = {
  className: '',
};

export default Notification;
