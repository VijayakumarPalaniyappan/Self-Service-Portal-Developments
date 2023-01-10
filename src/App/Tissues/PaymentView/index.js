import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import './styles.css';
import Elementor from '../../Cells/Form/Elementor/index';
import { useSelector,useDispatch } from 'react-redux';
import Loader from '../../Atoms/Loader';
import dataService from '../../../Common/Services/DataService';
import {
  getElements
} from '../../../Store/Slices/Entities/response/index';

const PaymentView = (props) => {
  const { content = {} } = props || {};
  const { layout = {} } = props.content || {};
  const dispatch = useDispatch();
  const [contentData, SetContentData] = useState({
    panelsData: {},
    steps: {},
    stepsList: {},
    stepKeys: [],
    formsList: {},
    loadingCheck: false,
    isStepFormSubmitted: false,
    isSearchForm: false,
  });

  let [result, setResult] = useState({});
  let { isAPICallInProgress } = useSelector((storeState) => storeState.entities.response);
  
  const getPanles = async (formName) => {
    if (content.layout && content.layout.viewType) {
      /* function to get forms from node using formData */
      let panels = {};
      panels = await dispatch(getElements(
        (content.layout && content.layout.viewType && `${content.layout.viewType}`) ||
          '',
        content,
        (content.layout && content.layout.viewType && `${content.layout.viewType}`) ||
          '',
        SetContentData
      ));
      SetContentData((prevContentData) => ({
        ...prevContentData,
        panelsData: { ...panels },
      }));
    }
  };

  useEffect(() => {
    /* use effect to get forms which contains element properties */
    setResult(props.formData);
  }, [props.formData]);

  useEffect(() => {
    /* use effect to get forms which contains element properties */
    const callForms = async () => {
      await getPanles();
    };
    callForms();
  }, [content.layout, props.currentLanguage]);

  if (isAPICallInProgress) {
    /* loader to show untill API call gets completed */
    return <Loader loading={isAPICallInProgress} />;
  }
  return (
    <div className={`${layout.formType === 'searchForm' ? 'searchContainer' : 'container-fluid'}`}>
      {
        <div className="row">
          <div className={`col-sm-9 col-md-12  stepFormWrapper px-md-5  col-lg-12 py-4`}>
            <div className={`${props.cardBorder || ''}`}>
              {content.layout && content.layout.viewType
           &&
                contentData.panelsData &&
                contentData.panelsData[content.layout.viewType] &&
                contentData.panelsData[content.layout.viewType].cards &&
                contentData.panelsData[content.layout.viewType].cards.length > 0 &&
                contentData.panelsData[content.layout.viewType].cards.map((element, index) => {
                  return (
                    <Elementor                   
                      key={element.name ? element.name + index : "id"  + index}
                      element={element}
                      constantsList={{}}
                      image={element.image}
                      cardMembers={element.cardMembers}                     
                      result={result}
                      contentClassName="disbursement-card-element-content"
                      {...props}
                    />
                  );
                })}
            </div>
          </div>
        </div>
      }{' '}
    </div>
  );
};
PaymentView.propTypes = {
  layout: PropTypes.string,
};

export default PaymentView;
