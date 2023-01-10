import React, { useEffect, useState } from 'react';
// import "./styles.css";
import { Styles } from './styles';
import { useSelector } from 'react-redux';

const Footer = () => {
  const [width, setWidth] = useState(window.innerWidth);
  const [height, setHeight] = useState(window.innerHeight);
  const { currentLanguage } = useSelector((storeState) => storeState.language);
  const content = require(`./Content/${currentLanguage}.json`);

  let imgSrc;
  try {
    imgSrc = require(`../../../Assets/Images/${content.companyLogo}`).default
  } catch (e) {
    imgSrc = '';
  }

  useEffect(() => {
    window.addEventListener('resize', updateWindow);
    return () => {
      window.removeEventListener('resize', updateWindow);
    };
  }, []);

  const updateWindow = () => {
    setWidth(window.innerWidth);
    setHeight(window.innerHeight);
  };
  
  const size = 'width='+width+',height='+height; 

  /** Function to open footer links in new browser window,  enjects value of PUBLIC_URL to link path  */
  const openWindow = (newWindow) => {
    const updatedWindow = process.env.PUBLIC_URL ?  process.env.PUBLIC_URL + newWindow : newWindow;
    window.open(updatedWindow,'_blank', size)
  }
  
  return (
    <React.Fragment>
      <Styles />
      <footer className="footer ">
        <div className="container-fluid px-md-5" >
          <div className={content.quickLinksRow} >
            {content.quickLinks.map((quick) => (
              (quick.link !== content.quickLinks[content.quickLinks.length - 1].link  ) ?
              <div key={quick.link} className={content.quickLinksCol} >
                <span className="span" onClick={() => openWindow(quick.to)} >{quick.link}</span>
              </div>
              :
              <div key={quick.link} className={content.quickLinksColLast} > 
                <span className="span" onClick={() => openWindow(quick.to)} >{quick.link}</span>
              </div>
            ))}
          </div>
          <div className={content.companyLogoRow}>
            <div className={content.companyLogoCol} > 
              <img
                src={imgSrc}
                alt=""
                className="clientLogo"
              />
            </div>
            <div className={content.copyRightsTextColClassName} >
              <p className={content.copyRightsTextClassName}>&copy; {content.copyRightsText}</p> 
            </div>              
          </div>
        </div>
      </footer>
    </React.Fragment>
  );
};

export default Footer;
