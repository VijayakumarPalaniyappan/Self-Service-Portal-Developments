import React,{useEffect, useState} from 'react';
import PropTypes from 'prop-types';
import './styles.css';
import Tippy from '@tippyjs/react';

const ToolTip = (props) => {
  const [width, setWidth] = useState(window.innerWidth);
  const { filename, alt,  content, forAddress, toolTipConfig, hidden, hideElement} = props;
  const {layout} = content || {};
  const tooltipLayout = require('./addressTooltip.json');
  
  let imgSrc;
  try {
    imgSrc = require(`../../../Assets/Images/${filename}`).default;
  } catch (e) {
    imgSrc = '';
  };
  useEffect(() => {
    window.addEventListener('resize', updateWindow);
    return () => {
      window.removeEventListener('resize', updateWindow);
    };
  }, []);

  const updateWindow = () => {
    setWidth(window.innerWidth);
  };
  const smallScreen = width <= 375 || false;
  //if (toolTipConfig.hidden) return;
 
  if (!forAddress) {  
    return (
      <>
        <div className={hideElement ? `layout?.toolTipStyle?.toolTipClasses?.outerRow hideElement `:  `layout?.toolTipStyle?.toolTipClasses?.outerRow`} >
          <Tippy  
                placement={layout?.toolTipStyle?.toolTipClasses?.placement}
                maxWidth = {layout?.toolTipStyle?.toolTipClasses?.maxWidth}
                content={
                  <div className={layout?.toolTipStyle?.toolTipClasses?.contentOuterCol}>
                    <div className={layout?.toolTipStyle?.toolTipClasses?.titleOuterRow} >
                      <div className={layout?.toolTipStyle?.toolTipClasses?.titleInnerCol} 
                               style={layout?.toolTipStyle?.tipStyle?.titleInnerCol}>
                        {(!toolTipConfig && !toolTipConfig?.hideLabel) ?
                        <strong className={layout?.toolTipStyle?.toolTipClasses?.titleInnerRow}>Password Rules</strong> 
                        :
                        <strong className={layout?.toolTipStyle?.toolTipClasses?.titleInnerRow}>{toolTipConfig.label} </strong> 
                        }
                      </div>
                    </div>
                    <div className={layout?.toolTipStyle?.toolTipClasses?.tipsOuterRow}>
                      <div className={layout?.toolTipStyle?.toolTipClasses?.tipsOuterCol} 
                               style={layout?.toolTipStyle?.tipStyle?.tipOuterCol}>
                        {  props?.toolTip?.map((tip, index) =>
                          <div >
                            <ul key={index} className={layout?.toolTipStyle?.toolTipClasses?.tipsInnerRow} >
                            {/* {(!toolTipConfig && !toolTipConfig?.numberedList) ?

                              <div className={layout?.toolTipStyle?.toolTipClasses?.tipsInnerColPullet}>{'\u2022'}</div> 
                              :
                              <div className={layout?.toolTipStyle?.toolTipClasses?.tipsInnerColPullet}>{index+1 +'. '}</div> 
                            } */}
                            {
                            (!toolTipConfig && !toolTipConfig?.numberedList)  ?
                              <div className={layout?.toolTipStyle?.toolTipClasses?.tipsInnerColPullet}>{'\u2022'}</div> 
                              : 
                              (toolTipConfig && !toolTipConfig?.numberedList) ?
                              <div className={layout?.toolTipStyle?.toolTipClasses?.tipsInnerColPullet}>{''}</div> 
                              :
                              <div className={layout?.toolTipStyle?.toolTipClasses?.tipsInnerColPullet}>{index+1 +'. '}</div> 
                            }
                              <div className={layout?.toolTipStyle?.toolTipClasses?.tipsInnerColText} >{tip}</div>
                            </ul>
                          </div> 
                        )}
                      </div>
                    </div>
                  </div>
                }   
            >
            <img
              src={imgSrc}
              className= "row mt-1 pt-5 px-md-2 px-0 pl-md-2 pl-1 justify-content-center  "
              alt={alt}
            />
          </Tippy>
        </div>
      </>
    );
  }
  else 
  return(
    <div className={hideElement ? "hideElement" : ''}>
     <Tippy 
        placement={smallScreen ? tooltipLayout?.toolTipStyle?.toolTipClasses?.smallScreenPlacement :
                                 tooltipLayout?.toolTipStyle?.toolTipClasses?.placement}
        maxWidth = {tooltipLayout?.toolTipStyle?.toolTipClasses?.maxWidth}
        content={ 
          <div  className={`toolTipBorder ${tooltipLayout?.toolTipStyle?.toolTipClasses?.contentOuterCol}`}
                style={tooltipLayout?.toolTipStyle?.tipStyle?.tipOuterCol}>
            <div className={tooltipLayout?.toolTipStyle?.toolTipClasses?.tipsOuterRow}>
              <div className={tooltipLayout?.toolTipStyle?.toolTipClasses?.tipsOuterCol} >
                <div className=" pb-2 pt-1" >{props?.toolTip}</div>
              </div>  
            </div>
          </div>
        }> 

        <img
          src={imgSrc}
          className= {"toolTip row mt-1 pt-0 px-2 pl-0 justify-content-center "}             
          alt={alt}
        />
      </Tippy>
    </div>
  )
      
};
ToolTip.propTypes = {
  icon: PropTypes.oneOfType([PropTypes.arrayOf(PropTypes.string), PropTypes.string]),
  label: PropTypes.string,
  size: PropTypes.string,
};

export default ToolTip;
