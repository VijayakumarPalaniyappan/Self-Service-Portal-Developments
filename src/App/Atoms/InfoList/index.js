import React from 'react';
import PropTypes from 'prop-types';
import './styles.css';

const InfoList = (props) => {
  const { list, ...rest } = props;

  const listElements = list.map((obj, index) => {
    return (
      <li key={index}>
        <div>
          <p className="label">{obj.label}</p>
          <p className="value">{obj.value}</p>
        </div>
      </li>
    );
  });

  return (
    <ul className="infoList" {...rest}>
      {listElements}
    </ul>
  );
};
InfoList.propTypes = {
  list: PropTypes.arrayOf(PropTypes.shape({ label: PropTypes.string, value: PropTypes.string })),
};

export default InfoList;
