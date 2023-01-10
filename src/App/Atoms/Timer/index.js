import React, { useState, useRef, useEffect } from 'react';
import './styles.css';
import PropTypes from 'prop-types';
import { useSelector } from 'react-redux';

const Timer = (props) => {
  const {
    id,
    name,
    label,
    value,
    className,
    style,
    hideElement,
  } = props;
const { start } = useSelector((storeState) => storeState.startTimer);

  // We need ref in this, because we are dealing
  // with JS setInterval to keep track of it and
  // stop it when needed
  const Ref = useRef(null);
  // The state for our timer
  const [timer, setTimer] = useState('00:00:00');
  const [btnDisabled, setBtnDisabled] = useState(true);

  const getTimeRemaining = (e) => {
    const total = Date.parse(e) - Date.parse(new Date());
    const seconds = Math.floor((total / 1000) % 60);
    const minutes = Math.floor((total / 1000 / 60) % 60);
    const hours = Math.floor((total / 1000 / 60 / 60) % 24);
    if (total == 0) {
      setBtnDisabled(false);
      clearInterval(Ref.current);
    }
    return {
      total,
      hours,
      minutes,
      seconds,
    };
  };

  const startTimer = (e) => {
    let { total, hours, minutes, seconds } = getTimeRemaining(e);
    if (total > 0) {
      // update the timer
      // check if less than 10 then we need to
      // add '0' at the beginning of the variable
      setTimer(
        // (hours > 9 ? hours : '0' + hours) +
        //   ':' +
        (minutes > 9 ? minutes : '0' + minutes) + ':' + (seconds > 9 ? seconds : '0' + seconds)
      );
    } else {
      setTimer('00:00');
    }
  };

  const clearTimer = (e) => {
    // If you adjust it you should also need to
    // adjust the Endtime formula we are about
    // to code next
    setTimer('00:45');

    // If you try to remove this line the
    // updating of timer Variable will be
    // after 1000ms or 1sec
    if (Ref.current) clearInterval(Ref.current);
    const id = setInterval(() => {
      startTimer(e);
    }, 1000);
    Ref.current = id;
  };

  const getDeadTime = () => {
    let deadline = new Date();
    setBtnDisabled(true);
    // This is where you need to adjust if
    // you entend to add more time
     deadline.setSeconds(deadline.getSeconds() + parseInt(value));
    return deadline;
  };

  // We can use useEffect so that when the component
  // mount the timer will start as soon as possible

  // We put empty array to act as componentDid
  // mount only
  useEffect(() => {
    clearTimer(getDeadTime());
    //setTimer('00:00:00')
  }, []);
  useEffect(() => {
    start && clearTimer(getDeadTime());
    //setTimer('00:00:00')
  }, [start]);
  // Another way to call the clearTimer() to start
  // the countdown is via action event from the
  // button first we create function to be called
  // by the button
  const onClickReset = () => {
    clearTimer(getDeadTime());
  };
  let additionalClasses = hideElement ? 'hideElement' : '';
  return (
    <div className={className + ' ' + additionalClasses + ' timerClass'} style={style}>
      <h6>{timer} Seconds</h6>
      <button
        className="btn btn-link px-0 mt-0 pt-0 timerClass"
        disabled={btnDisabled}
        onClick={onClickReset}
      >
        Resend security code
      </button>
    </div>
  );
};

Timer.propTypes = {
  id: PropTypes.string,
  name: PropTypes.string,
  label: PropTypes.string,
  value: PropTypes.any,
  valueIn: PropTypes.any,
  onChange: PropTypes.func,
  onBlur: PropTypes.func,
  className: PropTypes.string,
  type: PropTypes.string,
  hidden: PropTypes.bool,
  required: PropTypes.bool,
  defaultValue: PropTypes.string,
  placeholder: PropTypes.string,
};
Timer.defaultProps = {
  value: '',
  valueIn: '',
  hidden: false,
  className: '',
  classNameWrapper: '',
  type: 'text',
  required: false,
  defaultValue: null,
};

export default Timer;
