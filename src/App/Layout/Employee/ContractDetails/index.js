import React, { Suspense, useEffect, useState } from 'react';
import SectionHeader from '../../../Molecules/SectionHeader';
import { useDispatch, useSelector } from 'react-redux';
import ClientContractDetailsView from '../../../Tissues/ClientContractDetailsView/index';
import { callConstants } from '../../../../Store/Slices/Entities/constants/index';
import { constantsList } from '../../../../Common/Constants/index';
import './styles.css';

const ContractDetails = (props) => {
  const dispatch = useDispatch();
  
  const { currentLanguage } = useSelector((storeState) => {
    return storeState.language;
  });

  const [content, SetContent] = useState({});

  useEffect(() => {
    /* use effect to get Company Profile layout content dependent on language */
    let contentInfo = require(`./Content/${currentLanguage}.json`);
    if (contentInfo) SetContent(contentInfo);
  }, [currentLanguage]);

  useEffect(() => {
    /* useEffect to get all constants through API call */
    constantsList.forEach((element) => {
      dispatch(callConstants(element));
    });
  }, []);

  const breadcrumbs = [{ to: '', text: 'Informations' }];

  return (
    <div>
      <>
        <SectionHeader
          title={(content.viewContent && content.viewContent.title) || ''}
          breadcrumbs={breadcrumbs}
          secionElements = {content.layout && content.layout.sectionHeader && content.layout.sectionHeader.elements || []}
          current={(content.viewContent && content.viewContent.displayName) || ''}
          stpClick = {false}
          
        />
        <Suspense fallback={<div>Loading...</div>}>
          <div className="groupInfoWrapper">
            <ClientContractDetailsView
              content={content}
              dispalyMode={true}
              showTitle={true}
              {...props}
            />
          </div>
        </Suspense>
      </>
    </div>
  );
};

export default ContractDetails;
