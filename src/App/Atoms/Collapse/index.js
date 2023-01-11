import React, { useState } from 'react';
import './styles.css';
import Icon from '../Icon';

const CollapseOptions = (props) => {
  const {
    options,
  } = props;
  return (
    <div>
      {options.map((option, indexOption) => {
        return (
          <div key={`collapse-option-${indexOption}`} className={`${option.className} accordion-item`}>
            <div>{option.text}</div>
          </div>
        )
      })}
    </div>
  );
};

const CollapseContent = (props) => {
  const {
    content,
  } = props;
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
            <p className='accordion-content-item-text'>
              <span className='accordion-content-item-title'>{`${contentInfo.title} `}</span>
              {contentInfo.content}
            </p>
          </div>
        )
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
    downArrow,
    isAccordionImageLeftSide = false
  } = props;
  const [isActive, setIsActive] = useState(false);
  const openClasses = isActive ? 'dropdown-item-open' : '';
  const textClasses = fileName ? 'accordion-text' : 'accordion-text-no-image';
  let imgSrc;
  let upArrowSrc;
  let downArrowSrc;

  try {
    imgSrc = require(`../../../Assets/Images/${filename}`).default;
  } catch (e) {
    imgSrc = '';
  };
  try {
    upArrowSrc = require(`../../../Assets/Images/${upArrow}`).default;
  } catch (e) {
    upArrowSrc = '';
  };
  try {
    downArrowSrc = require(`../../../Assets/Images/${downArrow}`).default;
  } catch (e) {
    downArrowSrc = '';
  };

  return (
    <div className={`${className} ${openClasses}`}>
      <div
        className="accordion-title"
        onClick={() => {
          if (subOptions.length > 0) setIsActive(!isActive);
          if (content.length > 0) setIsActive(!isActive);
          if (props.children) setIsActive(!isActive);
          /** display modal */
          (!(subOptions.length > 0) && !((content.length > 0))) ?
            onClick() :
            console.log('')
        }
        }
      >
        <div className="accordion-image-container">
          {/* { fileName && (
            <Icon
              icon={['fas', 'trash-alt']}
              className="action delete-cursor"
            />
          )} */}
          {filename && (
            <img
              src={imgSrc}
              className=""
              alt="settingIcon"
            />
          )}
          <div className={textClasses} >{title}</div>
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
            ) : null}</div>
      </div>
      {isActive && subOptions.length > 0 && (
        <div className="accordion-options px-1">
          {/* // <div className={content.hasTopPadding ? 'accordion-content-padding' : 'accordion-content'}> */}

          <CollapseOptions
            options={subOptions}
          />
        </div>
      )}
      {isActive && content.length > 0 && (
        <div className={content.hasTopPadding ? 'accordion-content-padding' : 'accordion-content'}>
          <CollapseContent
            content={content}
          />
        </div>
      )}
      {isActive && props.children && (
        <div>
          {props.children}
        </div>
      )}
    </div>
  );
};

export default Collapse;