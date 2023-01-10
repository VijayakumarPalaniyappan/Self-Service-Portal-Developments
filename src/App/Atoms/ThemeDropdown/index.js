//This component is used to display the themes in the header
import React from 'react';
import PropTypes from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';
// import { CHANGE_THEME } from '../../../Store/Slices/Language';
// import { CHANGE_THEME } from '../../../Store/Slices/ThemeValues';
import { CHANGE_THEME } from '../../../Store/Slices/Theme';
import { APPLY_THEME } from '../../../Store/Slices/Theme';
import { useHistory } from 'react-router-dom';
import Image from '../Image';
import Icon from '../Icon';
import Button from '../Button';
import './style.css';
const ThemeDropdown = (props) => {
  const {
    dropDownType,
    filename,
    alt,
    className,
    classNameWrapper,
    iconPrefix,
    iconName,
    dropdownClassName,
    options,
    optionType,
    //...rest
  } = props;


  const dispatch = useDispatch();
  let history = useHistory();

  //const { availableLanguages } = useSelector((storeState) => storeState.language);
  //Getting the available themes from store
  const { availableThemes } = useSelector((storeState) => storeState.theme);
  const handleThemeChange = (event) => {
    dispatch(CHANGE_THEME(event.target.value));
  };

  let icon = '';

  if (dropDownType === 'image') {
    icon = (
      <Image
        filename={filename}
        alt={alt}
        className={className}
        classNameWrapper={classNameWrapper}
        data-toggle="dropdown"
        aria-haspopup="true"
        aria-expanded="false"
      ></Image>
    );
  } else if (dropDownType === 'fontAwesome') {
    icon = (
      <Icon
        className={className}
        icon={[iconPrefix, iconName]}
        size="2x"
        role="button"
        data-toggle="dropdown"
        aria-haspopup="true"
        aria-expanded="false"
      ></Icon>
    );
  }

  return (
    <React.Fragment>
      {icon}
      <div className={dropdownClassName}>
        {options
          ? options.map((option, index) => {
              return (
                <Button
                  key={`button${index}`}
                  className="dropdown-item"
                  value={option.value}
                  onClick={() => {
                    history.push(option.to);
                  }}
                  noBackground={true}
                >
                  {option.text}
                </Button>
              );
            })
          : 
          // optionType === 'theme'
          // ?
           availableThemes.map((option) => {
              return (
                <Button className="dropdown-item" value={option.value} onClick={handleThemeChange}>
                  {option.text}
                </Button>
              );
            })
          // : ''
          }
          
        {/* commented this to implement sign out after sign in and it was displaying in all dropdown menu */
        /*<button
          type="button"
          class="btn dropdown-item"
          data-target="#userLogout"
          data-toggle="modal"
        >
          Sign Out
        </button>  */}
      </div>
    </React.Fragment>
  );
};

ThemeDropdown.propTypes = {
  dropDownType: PropTypes.string,
  filename: PropTypes.string,
  alt: PropTypes.string,
  className: PropTypes.string,
  classNameWrapper: PropTypes.string,
  iconPrefix: PropTypes.string,
  iconName: PropTypes.string,
  dropdownClassName: PropTypes.string,
  options: PropTypes.arrayOf(
    PropTypes.shape({ value: PropTypes.string, text: PropTypes.string, to: PropTypes.string })
  ),
  optionType: PropTypes.string,
};

ThemeDropdown.defaultProps = {
  dropDownType: '',
  filename: '',
  alt: 'An image',
  className: '',
  classNameWrapper: '',
  iconPrefix: '',
  iconName: '',
  dropdownClassName: '',
  options: [],
  optionType: '',
};

export default ThemeDropdown;
