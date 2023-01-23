import React, { useState , useEffect} from 'react';
import PropTypes from 'prop-types';
import { useSelector,useDispatch } from 'react-redux';
import { HIDE_CONTINUE_BUTTON, HIDE_BACK_BUTTON } from '../../../../Store/Slices/StepForm';

// import './styles.css';
import { Styles } from './styles';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
const StepperNavigation = (props) => {
  const { content, stepKeys, goBackStep, checkStatus } = props;
  const [navigationContent, SetNavigationContent] = useState({});
  const { currentLanguage } = useSelector((storeState) => storeState.language);
  const dispatch = useDispatch();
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
                  // if (formik?.values?.CoverageSelection?.hideTableCoverage==false && currentStep == 3) {
                    dispatch(HIDE_CONTINUE_BUTTON({ hideContinueBtn: false }));
                    dispatch(HIDE_BACK_BUTTON({ hideBackBtn: false }));
                  // }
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
