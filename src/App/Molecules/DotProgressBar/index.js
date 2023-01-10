import React from 'react';
import PropTypes from 'prop-types';
import { Image } from '../../Atoms';
import './styles.css';
import moment from 'moment';
const DotProgressBar = (props) => {
  const { className, img, title, body, children, hasDivider, result, ...rest } = props;
  let { element = {} } = props;
  let classes = '';
  if (className) {
    classes += className;
  }

  var colors = [
    '#d0377c',
    '#1e2e5d',
    '#41d1c8',
    '#bbbb6d',
    '#b39fd4',
    '#d0377c',
    '#1e2e5d',
    '#41d1c8',
    '#bbbb6d',
    '#b39fd4',
    'aqua',
    'black',
    'blue',
    'fuchsia',
    'gray',
    'green',
    'lime',
    'maroon',
    'navy',
    'olive',
    'orange',
    'purple',
    'red',
    'silver',
    'teal',
    'white',
    'yellow',
  ];

  const format1 = 'DD-MM-YYYY HH:mm:ss';

  return (
    <div className={`dot_progress_bar`}>
      {result &&
      element &&
      element.name &&
      element.dataObject &&
      result[element.name] &&
      result[element.name][element.dataObject] &&
      result[element.name][element.dataObject].length &&
      result[element.name][element.dataObject].length > 0 ? (
        <ul className="events">
          {result[element.name][element.dataObject].map((ele, index) => {
            return (
              <li key = {index}>
                <time
                  style={{
                    '--my-color-var': `3px solid ${colors[index]} `,
                  }}
                ></time>
                <span
                  style={{
                    borderLeft: `${
                      index ===
                      (result[element.name][element.dataObject] &&
                        result[element.name][element.dataObject].length &&
                        result[element.name][element.dataObject].length - 1)
                        ? ''
                        : `3px solid ${colors[index]}`
                    }`,
                  }}
                >
                  <strong className= "mt-n1">{ele.actionDescription}</strong> {moment(`${ele.date}`).format(format1)} |{' '}
                  {ele.actionTitle}
                </span>
              </li>
            );
          })}
        </ul>
      ) : (
        ''
      )}
    </div>
  );
};
DotProgressBar.propTypes = {
  icon: PropTypes.oneOfType([PropTypes.string, PropTypes.arrayOf(PropTypes.string)]),
  title: PropTypes.string,
  body: PropTypes.string,
  hasDivider: PropTypes.bool,
};
DotProgressBar.defaultProps = {
  hasDivider: true,
};

export default DotProgressBar;
