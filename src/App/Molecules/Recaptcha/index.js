import React from 'react';
import PropTypes from 'prop-types';
import { Styles } from './styles';
import ReCAPTCHA from "react-google-recaptcha";

const Recaptcha = (props) => {
  const {
    onChange = () => {},
    siteKey,
    recaptchaRef,
    isVisible,
  } = props;

  const extraProps = {};

  if ( !isVisible ) {
    extraProps.size = 'invisible';
  }

  return (
    <>
      <Styles />
      <ReCAPTCHA
        ref={recaptchaRef}
        sitekey={siteKey}
        onChange={()=> onChange()}
        {...extraProps}
      />
    </>
  );
};

Recaptcha.propTypes = {
  onChange: PropTypes.func,
  siteKey: PropTypes.string,
  isVisible: PropTypes.bool,
};
Recaptcha.defaultProps = {
    onChange: () => {},
    siteKey: '',
    isVisible: true,
};

export default Recaptcha;
