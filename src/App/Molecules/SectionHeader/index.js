import React from 'react';
import PropTypes from 'prop-types';
import { Linker } from '../../Atoms';
// import './styles.css';
import { Styles } from './styles';
import { Button } from '../../Atoms';
import { useHistory } from 'react-router-dom';
import $ from 'jquery';
import Elementor from '../../Cells/Form/Elementor';
import { useSelector } from 'react-redux';
import { reduxConstants } from '../../../Common/Constants/index';
import { getValueFromKeyStringAcceptArray } from '../../Utils/Helper/GetValueFromKeyStringAcceptArray';

const SectionHeader =
  (props) => {
    const {
      title = '',
      breadcrumbs,
      current,
      sectionHeaderButtons = [],
      sectionElements = [],
      leftColumnClass = '',
      rightColumnClass = '',
      showContent = [],
      mappingObject = {},
      config = {},
      filename,
      specialHeaderWidth,
      className,
      ...rest
    } = props;
    let history = useHistory();
    let username;
    let loggedUserEntity =
      useSelector((store) => eval(reduxConstants.GetLoggedUserLegalEntity.uiPath)) || {};
    // determines the left and right column classes
    const leftClassContainer = leftColumnClass ? leftColumnClass : specialHeaderWidth ? 'col-sm-6 col-lg-6 col-md-12' : 'col-sm-6 col-lg-6';
    const rightClassContainer = rightColumnClass ? rightColumnClass : 'col-sm-6 col-lg-6 align-self-center text-sm-right';
    // given an array of button configs renders the buttons based on their configurations
    let sectionConfig;

    if (sectionHeaderButtons) {
      sectionConfig = sectionHeaderButtons.map((config, index) => {
        let modalShowHide = () => {
          props.setModelSubmitSuccess && props.setModelSubmitSuccess(false);
          config.target && $("#" + config.target).modal('show');
        }
        return (
          <Button
            key={index}
            stpClick={props.stpClick == false ? false : true}
            rounded
            type="submit"
            data-target={'#' + config.target}
            data-toggle={config.toggle}
            onClick={config.target ? modalShowHide : () => {
              config.toggle ? history.push('#') : history.push(config.url);
            }}
          >
            {config.icon && (
              <img src={require(`../../../Assets/Images/${config.icon}`).default} className="pr-2" alt="" />
            )}
            {config.label}
            {config.carat && <span class="caret"></span>}
          </Button>
        );
      });
    }

    if (sectionElements) {
      sectionConfig = sectionElements.map((element) => {
        return showContent.includes(element.id) || showContent.length === 0 ? (
          <Elementor
            key={element.name}
            element={element}
            showContent={showContent}
            {...props}
          />
        ) : null;
      });
    }

    const links = breadcrumbs.map((breadcrumb, index) => {
      return (
        <li key={index}>
          <Linker to={breadcrumb.to}>{breadcrumb.text}</Linker>
          <span> / </span>
        </li>
      );
    });

    links.push(<li key={-1}>{current}</li>);

    let namesArray = [];
    /** Function to get logged username (first, last) from redux, store names in namesArray */
    const getUsername = () => {
      const fieldsLength = mappingObject?.reduxObjectFields?.length;
      for (let i = 0; i < fieldsLength; i++) {
        namesArray[i] = getValueFromKeyStringAcceptArray(loggedUserEntity, mappingObject?.reduxObjectPath, mappingObject?.reduxObjectFields[i])
      }
    };
    getUsername();
    let imgSrc;
    try {
      imgSrc = require(`../../../Assets/Images/${filename}`).default;
    } catch (e) {
      imgSrc = '';
    };
    return (
      <React.Fragment>
        <Styles />
        <div className="w-100  px-3 px-md-5 border-bottom sectionHeader " style={config.style} {...rest}>
          <div className="row">
            <div className={leftClassContainer}>
              {/*<div className="col-sm-12 col-lg-6">*/}
              {/* {filename && (
                <img
                  src={imgSrc}
                  className=""
                  alt="settingIcon"
                />
              )} */}
              {filename && links && (
                <ul className="breadcrumbs mb-0 pt-2 px-md-0 px-1 ">
                  <div>
                    <img
                      src={imgSrc}
                      className="pr-2"
                      alt="settingIcon"
                    />
                    {links}

                  </div>
                </ul>
              )}

              <h1 className={`${className}   title`}>{title}{' '}{namesArray[0]}</h1>
            </div>
            <div className={rightClassContainer}>
              {/*<div className="col-sm-12 col-lg-6 align-self-center text-sm-right">*/}
              <div className="align-items-center d-flex">{sectionConfig}</div>
            </div>
          </div>
        </div>
      </React.Fragment>
    );
  };
SectionHeader.propTypes = {
  title: PropTypes.string,
  breadcrumbs: PropTypes.arrayOf(PropTypes.shape({ to: PropTypes.string, text: PropTypes.string })),
  current: PropTypes.string,
  showContent: PropTypes.array,
};
SectionHeader.defaultProps = {
  breadcrumbs: [],
  showContent: [],
};

export default SectionHeader;
