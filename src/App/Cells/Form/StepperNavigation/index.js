import React, { useState , useEffect} from 'react';
import PropTypes from 'prop-types';
import { useSelector } from 'react-redux';
// import './styles.css';
import { Styles } from './styles';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
const StepperNavigation = (props) => {
  const { content, stepKeys, goBackStep, checkStatus } = props;
  const [navigationContent, SetNavigationContent] = useState({});
  const { currentLanguage } = useSelector((storeState) => storeState.language);
 
  useEffect(() => {
    //SetNavigationContent(() => require(`./Content/${currentLanguage}.json`));
    SetNavigationContent(content)
  }, [currentLanguage, content]);

 
  return (
    <React.Fragment>
      <Styles />
      <ul>
        {stepKeys?.map((step, indexStep) => {
            var iconValue = navigationContent?.statusIcons?.[checkStatus(step, stepKeys)];
            if (!iconValue) {       
              iconValue = 'lock';
            }
           
          return (
            <li key={step} className={checkStatus(step, stepKeys)}>
              <div className={`hexagon hexagon-${checkStatus(step, stepKeys)}`}>
                {checkStatus(step, stepKeys) !== 'complete' && 
                  (<p className={`hexagonText hexagonText-${checkStatus(step, stepKeys)}`}>{indexStep + 1}</p>)
                }
              </div>
              <a
                onClick={() => {
                  goBackStep(stepKeys.indexOf(step));
                }}
                className={`stepper-${checkStatus(step, stepKeys)} h-100`} 
              >
                {content.forms[step] && content.forms[step].displayName}
                { (
                  <FontAwesomeIcon
                    icon={['fas', iconValue]}
                    size="2x"
                    className={`ico ico-${checkStatus(step, stepKeys)}`}
                  />
                )}
              </a>
            </li>
          );
        })}
      </ul>
    </React.Fragment>
  );
};
StepperNavigation.propTypes = {
  content: PropTypes.object,
  stepKeys: PropTypes.array,
  goBackStep: PropTypes.func,
  checkStatus: PropTypes.func,
};

export default StepperNavigation;
