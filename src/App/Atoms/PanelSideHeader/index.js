import React from 'react';
import PropTypes from 'prop-types';
import { Image } from '../../Atoms';

import './styles.css';
const PanelSideHeader = (props) => {
  const {
    label,
    formSideHeader,
    formMandatory,
    formSideHeaderContact,
    formSideHeaderWithImage,
    formSideHeaderWithImageBackground,
    filename,
    mandatory,
    formSideBigHeader,
    className,
    hideDefaultClass,
    hideElement,
    classNameWrapper,
    imgStyle,
    forRegisteration,
    config
  } = props;
  let additionalClasses = hideElement ? 'hideElement' : classNameWrapper;
  return (
    <div class={additionalClasses}>
    <div className="row">
      <div class={"col-md-12"}>
        {!formSideHeader &&
          !formMandatory &&
          !formSideHeaderContact &&
          !formSideHeaderWithImage &&
          !formSideBigHeader &&
          !formSideHeaderWithImageBackground && (

            <label className="panel-side-header" style={config}>{label}</label>
          )}

        {formSideHeader && <label className="form-side-header">{formSideHeader}</label>}
        {formSideHeaderContact && (
          <label className="form-side-header-contact">{formSideHeaderContact}</label>
        )}
        {formSideBigHeader && (
          <label className="form-side-big-header">
            {formSideBigHeader} {mandatory&&<span className='mandatory'>*</span>}
          </label>
        )}
        {/* {formSideBigHeader && mandatory && <label className="form-side-big-header">{formSideBigHeader}</label> <span>*</span>} */}
        {formMandatory && <label className="form-mandatory">{formMandatory}</label>}
        {formSideHeaderWithImage && (
          <div class="row">
            <div className={`${`col-1 panel-sid-img pr-1 py-1`}`}>
              <Image filename={filename} hideDefaultClass={hideDefaultClass} style={imgStyle}/>
            </div>
            <div className={!forRegisteration ? `${`col-11 panel-sid-cont`}` : `${`col-11 panel-sid-cont`} pl-xl-0 ` }>
              <span>
                <label className={!forRegisteration ? "panel-side-header-img" :
                                                       "panel-side-header-img pl-lg-0 mt-lg-0 pt-lg-2 pl-md-2 mt-md-1 pl-3 mb-0 pt-md-3 my-2 pt-1 " }>
                                  {formSideHeaderWithImage}
                </label>
              </span>
            </div>
          </div>
        )}
        {formSideHeaderWithImageBackground && (
          <div class="row">
            <Image filename={filename} hideDefaultClass={hideDefaultClass} />
            <span>
              <label className="readonly_label_very_big_content">{formSideHeaderWithImage}</label>
            </span>
          </div>
        )}
      </div>
    </div>
    </div>
  );
};
PanelSideHeader.propTypes = {
  label: PropTypes.string,
  formSideHeader: PropTypes.string,
  formMandatory: PropTypes.string,
  filename: PropTypes.string,
  formSideHeaderWithImage: PropTypes.string,
  hideDefaultClass: PropTypes.string
};
PanelSideHeader.defaultProps = {
  className: ''
};

export default PanelSideHeader;
