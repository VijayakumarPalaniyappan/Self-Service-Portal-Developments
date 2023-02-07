import React from 'react';
import PropTypes from 'prop-types';
import './styles.css';
// import { Tooltip } from 'chart.js';
import ToolTip from '../ToolTip';
import $ from 'jquery';
import Tippy from '@tippyjs/react';
import {  useSelector } from 'react-redux';
import { useState, useEffect } from 'react';
import Loader from '../../Atoms/Loader';

const Image = (props) => {
  const {
    filename,
    hidden,
    alt,
    label,
    className,
    classNameWrapper,
    isLeftLabel,
    hideDefaultClass,
    onClick,
    style,
    toolTip,
    formSideHeaderWithImage,
    name,
    modalPopUp,
    modalName,
    pdfURL,
    hideElement,
    ...rest
  } = props;

 

  let { codeIsEntered} = useSelector((storeState) => storeState.disableButton);
  const [showLoader, setShowLoader] = useState(true);
  const handleClick = (event) => {
    if (modalName) {
   
      if (modalPopUp) {
      
        setShowLoader(true);
        {
          showLoader && <Loader loading={showLoader} />;
        }
        $(`#${modalName}`).modal('toggle');
        $('#video1')?.get(0)?.play();
      }
    }
    event.stopPropagation();
   (name=="download") && window.open(pdfURL, '_blank');
    onClick && onClick(event);
  };
  let imgSrc;
  try {
    imgSrc = require(`../../../Assets/Images/${filename}`).default;
  } catch (e) {
    imgSrc = '';
  }
 let additionalClasses = hideElement ? 'hideElement' : classNameWrapper;

 /** hide verify icon when security code not entered */
 let verifyIconClasses = ((name === 'verifyPhone' || name === 'verifyEmail') && !codeIsEntered) ? ' hideElement ' : '';


  $(function () {
    $('[data-toggle="tooltip"]').tooltip();
  });
  return (
    // <div
    //   className={
    //     (hideDefaultClass ? '' : 'd-flex flex-column justify-content-center ') +
    //     classNameWrapper
    //   }
    //   {...rest}
    // >

 <div
      className={
        (hideDefaultClass ? '' : 
       
        (name == 'video')? 
        'd-flex flex-column  ' : 
        (name == 'carrierLogo')? 
        'd-flex flex-column justify-content-center align-items-end ' : 
                          (name !== 'verifyEmail' &&  name !== 'verifyPhone' )? 
                          'd-flex flex-column justify-content-center align-items-center ' : 
                        
                          
                          'flex-column justify-content-center align-items-center ') +
                          classNameWrapper + additionalClasses + verifyIconClasses
      }
     
      {...rest}
    > 
      {/* {formSideHeaderWithImage && <span style={{ padding: '100px' }}>{label} </span>} */}
      {isLeftLabel && <span style={{ padding: '10px' }}>{label} </span>}
      {/** render email icon and other images */}
      {!props?.toolTip && imgSrc && (
        <img
          src={imgSrc}
          style={style}
          className={'img-fluid ' + className}
          hidden={hidden}
          onClick={handleClick}
          alt={alt}
        />
      )}
      {/** render tooltip icon */}
      {imgSrc && props?.toolTip && (
        <div className="row tippy-text mt-0 pt-0 ">
          <Tippy
            placement="right-end"
            maxWidth="250px"
            content={
              <div className="tippy-text mt-5 pt-3 px-2">
                <div className="row mt-5">
                  <div
                    className="col-12 mx-0 pt-3 pr-0 px-0 "
                    style={{
                      color: '#004280',
                      backgroundColor: '#EDF9FC',
                      fontWeight: 'bold',
                      fontSize: '12pt',
                    }}
                  >
                    <strong className="row ml-0 py-0 my-0 pb-1 pl-4 text-left">
                      Password Rules
                    </strong>
                  </div>
                </div>

                <div className=" row ">
                  <div
                    className="col-12 mr-3  pl-0 pr-3 mr-5 pb-3 pt-1"
                    style={{ color: '#202020', backgroundColor: '#EDF9FC' }}
                  >
                    {props?.toolTip?.map((tip, index) => (
                      <div>
                        <ul key={index} className="row mr-2">
                          <div className="col-1 px-0 mx-0">{'\u2022'}</div>
                          <div className="col-11 px-0 mx-0">{tip}</div>
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            }
          >
            <img
              src={imgSrc}
              style={style}
              hidden={hidden}
              className={'img-fluid ' + className}
              onClick={handleClick}
              alt={alt}
            />
          </Tippy>
        </div>
      )}

      {/* <span class="tooltiptext">Tooltip text</span> */}
      {isLeftLabel ? null : hideDefaultClass ? (
        <div>{label} </div>
      ) : (
        label && <h5 className={'mt-2 font-weight-bold'}>{label}</h5>
      )}

      {/* <button
        type="button"
        class="btn btn-secondary"
        data-toggle="tooltip"
        data-placement="top"
        title="Tooltip on top"
      >
        Tooltip on top
      </button> */}

      {/* <a href="#" data-toggle="tooltip" title="Some tooltip text!">
        Hover over me
      </a>
      <div class="tooltip bs-tooltip-top" role="tooltip">
        <div class="arrow"></div>
        <div class="tooltip-inner">Some tooltip text!</div>
      </div> */}
    </div>
  );
};
Image.propTypes = {
  filename: PropTypes.string,
  alt: PropTypes.string,
  label: PropTypes.string,
  className: PropTypes.string,
};
Image.defaultProps = {
  alt: 'An image',
  className: '',
  classNameWrapper: '',
};

export default Image;
