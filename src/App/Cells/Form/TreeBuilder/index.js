import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import './styles.css';
import CreateTreeList from '../../../Utils/Helper/CreateTreeList';
import dataService from '../../../../Common/Services/DataService';
import Elementor from '../../../Cells/Form/Elementor/index';

const TreeBuilder = (props) => {
  const { data: constantsData } = useSelector((storeState) => storeState.entities.constants);
  const {formName} = props;

  const content = props.content && props.content.forms && props.content.forms[formName] || {};
  const contentData = props.contentData && props.contentData.formsList && props.contentData.formsList[formName] || {};
  const [result, setResult] = useState({});

  const setTreeStructure = async (content, contentData) => {
    let responseData = await dataService.getAPIResponse({ insured: 1 }, content.actionCall);
    responseData = responseData ? Array.isArray(responseData) ? responseData : [responseData]  : null ;

    let treeListData = CreateTreeList.getTreeList(responseData,
      (contentData.treedata) || "", '', constantsData);

    setResult({treeCard:{
      treeData: treeListData,
      placementStyle: contentData.placementStyle || []
    }});
  }

  useEffect(() => {
    if (content && content.actionCall && contentData && contentData.treedata) {
      setTreeStructure(content, contentData);
    }
  }, [content, contentData]);

  return (
    <div>
      {result.treeCard && <Elementor
        {...props}
        key={`${`index`} element`}
        element={contentData.cards || {}}
        result={result}
      />}
    </div>
  );

};

export default TreeBuilder;