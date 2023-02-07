import React, { useState, useEffect } from 'react';
// import React, { useState, useEffect } from 'react';
import './styles.css';
import Icon from '../Icon';
import Image from '../Image/';
import Button from '../Button/';
import Linker from '../Linker/';

const CollapseOptions = (props) => {
  const { options } = props;

  return (
    <div>
      {options.map((option, indexOption) => {
        return (
          <div
            key={`collapse-option-${indexOption}`}
            className={`${option.className} accordion-item`}
          >
            <div>{option.text}</div>
          </div>
        );
      })}
    </div>
  );
};

const CollapseContent = (props) => {
  const { content } = props;

  return (
    <>
      {content.map((contentInfo, indexContent) => {
        return (
          // <div key={`collapse=-content-${indexContent}`} className={`accordion-content-item`}>
          //   <p className='accordion-content-item-text'>
          //     <span className='accordion-content-item-title'>{`${contentInfo.title} `}</span>
          //     {contentInfo.content}
          //   </p>
          // </div>
          <div key={`collapse=-content-${indexContent}`} className={`accordion-content-item`}>
            <p className="accordion-content-item-text pl-1 ml-1">
              <span className="accordion-content-item-title">{`${contentInfo.title} `}</span>
              {contentInfo.content}
            </p>
          </div>
        );
      })}
    </>
  );
};

const Collapse = (props) => {
  const {
    onClick = () => { }, 
    title,
    subOptions = [],
    className,
    fileName = '',
    to,
    content = [],
    filename,
    upArrow,
    notMenu,
    video,
    documents,
    linksToDownload,
    showFinalDiv,
    linkAdditionalClass,
    downArrow,
    panelLinks,
    modalName,
    hideElement,
    pdfURL,
    isAccordionImageLeftSide = false
  } = props;


  // setIsActive(!isActive);

  useEffect(() => {
    notMenu && setIsActive(true);
  }, []);


  useEffect(() => {
    notMenu && setIsActive(true);
  }, []);

  const [isActive, setIsActive] = useState(false);
  const openClasses = isActive ? 'dropdown-item-open' : '';
  const textClasses = fileName ? 'accordion-text' : 'accordion-text-no-image';
  let imgSrc;
  let upArrowSrc;
  let downArrowSrc;


  

  //function to download pdf file
  const handleClick = (url) => {
    window.open(url, '_blank');
  };

  try {
    imgSrc = require(`../../../Assets/Images/${filename}`).default;
  } catch (e) {
    imgSrc = '';
  }
  try {
    upArrowSrc = require(`../../../Assets/Images/${upArrow}`).default;
  } catch (e) {
    upArrowSrc = '';
  }
  try {
    downArrowSrc = require(`../../../Assets/Images/${downArrow}`).default;
  } catch (e) {
    downArrowSrc = '';
  }
  let additionalClasses = hideElement
    ? 'hideElement'
    : ``;
  return (
    // <div className={`${className} ${openClasses}` + notMenu? "collapse-border":""}>

    <div className={additionalClasses ? additionalClasses : `${className} ${openClasses}  ${notMenu ? 'collapse-border' : ''}`}>
      <div
        className="accordion-title"
        onClick={() => {
          if (subOptions.length > 0) setIsActive(!isActive);
          if (content.length > 0) setIsActive(!isActive);
          if (props.children) setIsActive(!isActive);
          /** display modal */
          !(subOptions.length > 0) && !(content.length > 0) ? onClick() : console.log('');
        }}
      >
        <div className="accordion-image-container">
          {/* { fileName && (
            <Icon
              icon={['fas', 'trash-alt']}
              className="action delete-cursor"
            />
          )} */}
          {filename && <img src={imgSrc} className="" alt="settingIcon" />}
          {notMenu && (
            <div>
              {isActive ? (
                <img src={upArrowSrc} className="" alt="upArrowSrc" />
              ) : (
                <img src={downArrowSrc} className="" alt="notfound" />
              )}
            </div>
          )}
          <div className={notMenu ? 'accordion-text-no-image-panel' : textClasses}>{title}</div>
        </div>
        <div className={`${isAccordionImageLeftSide ? 'accordion-image-container-left-side' : ''}`}>
          {subOptions.length > 0 || content.length > 0 || props.children ?
            (
              // <div>{isActive ? '-' : '+'}</div>
              isActive ?
                <img
                  src={upArrowSrc}
                  className=""
                  alt="upArrowSrc"
                /> :
                <img
                  src={downArrowSrc}
                  className=""
                  alt="notfound"
                />
            ) : null}
        </div>
      </div>
      {isActive && subOptions.length > 0 && (
        <div className="accordion-options px-1">
          {/* // <div className={content.hasTopPadding ? 'accordion-content-padding' : 'accordion-content'}> */}

          <CollapseOptions options={subOptions} />
        </div>
      )}

      {isActive && props.children && (
        <div>
          {props.children}
        </div>
      )}

      {isActive && content.length > 0 && (
        <div
          className={
            content.hasTopPadding || notMenu ? 'accordion-content-padding' : 'accordion-content'
          }
        >
          <CollapseContent content={content} />
          {notMenu && (
            <div>
             { showFinalDiv && <div className="row py-3">
                {video &&
                  <div className="col-11 col-lg-4 col-md-5 py-2">
                    <div class=" image-card-border-collapse">
                      <Image filename="image-video.png" name="video" />
                      <div className="play-icon">
                        <Image filename="icon-video.png" modalName={modalName} modalPopUp="true" />
                      </div>

                      <div class="text-block">Watch Video</div>
                    </div>
                  </div>
                }
                {/* <a target="_blank" rel="noopener noreferrer" href="http://your_url_here.html">Link</a> */}
               {documents && <div className="col-11 col-lg-4 col-md-5 py-2">
                  {' '}
                  <div class=" image-card-border-collapse">
                    <Image filename="image-brochure.png" name="video" />
                    {/* <a href="https://www.w3schools.com">Visit W3Schools</a> */}
                    {/* <a target="_blank" rel="noopener noreferrer" href="http://your_url_here.html">Link</a> */}
                    <div className="play-icon">
                      <Image filename="Icon PDF.png" name="download" pdfURL={pdfURL} />
                    </div>
                    <div class="text-block">
                      Download Brochure
                    </div>
                  </div>
                </div>
}
{ linksToDownload &&   <div className="col-11  col-lg-4  col-md-5 py-2">
                  <div id="panel" className="panel pt-3 pl-3 pr-3 pb-5">
                    Documents and Forms
                    <div className="panel-links">
                      {panelLinks.map((url, index) => (
                        <div id="urlLink" className={linkAdditionalClass}>
                          <a target="_blank" rel="noopener noreferrer" href={url.url}>{url.text}</a>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
}
              </div>}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Collapse;
