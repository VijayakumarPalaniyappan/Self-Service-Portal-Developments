import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import './styles.css';
import CreateTreeList from '../../../Utils/Helper/CreateTreeList';
import dataService from '../../../../Common/Services/DataService';
import CardGenerator from '../../../Cells/Card/CardGenerator/index';

const TreeCard = (props) => {
  const { content = {} } = props || {};
  const [contentData, SetContentData] = useState({panelsData: {} });
  const [selectOptions, setSelectOptions] = useState([]);
  const [result, setResult] = useState({});
  const { data: constantsData } = useSelector((storeState) => storeState.entities.constants);
  let { onLoadResponseList } = useSelector((storeState) => storeState.entities.response);

  const getPanles = async () => {
    if (content.layout && content.layout.viewType) {
      /* function to get forms from node using formData */
      let panels = {};
      panels = await dataService.getElements(
        (content.layout && content.layout.viewType && `${content.layout.viewType}`) ||
          '',
        content,
        (content.layout && content.layout.viewType && `${content.layout.viewType}`) ||
          '',
        SetContentData
      );
      SetContentData((prevContentData) => ({
        ...prevContentData,
        panelsData: { ...panels },
      }));
    }
  };

  const setContractInformation = async (selectedDataId) => {

    let treeListData = {};
    let treeDataObj = contentData.panelsData && contentData.panelsData[content.layout.viewType] ?
    contentData.panelsData[content.layout.viewType] : "";
    let actionCall = content.layout.actionCall;

    for (let i = 0; i < actionCall.length; i++) {
      let responseData = await dataService.getAPIResponse({ viewDetail: {id:selectedDataId} }, actionCall[i]);
      responseData = responseData ? Array.isArray(responseData) ? responseData : [responseData]  : null ;
      let treeData = CreateTreeList.getTreeList(responseData, treeDataObj ? treeDataObj[actionCall[i].treeName] : "", '', constantsData);
      treeListData = {...treeListData, ...{[actionCall[i].treeName]: treeData}}
    }

    treeListData = {...treeListData, ...{placementStyle: treeDataObj.placementStyle || []}};
    treeListData = {treeCard:treeListData};

    setResult((prevResultData) => {
      return {
        ...prevResultData,
        ...treeListData,
      };
    });

  }

  useEffect(() => {
    /* use effect to get forms which contains element properties */
    const callForms = async () => {
      await getPanles();
    };
    callForms();
  }, [content.layout]);

  useEffect(() => {
    if (content.layout && contentData.panelsData[content.layout.viewType] ) {
      let selectedDataId = "";
      let selectListConfig = content.layout.selectListConfig ?  content.layout.selectListConfig : "";
      if (selectListConfig){
        if (selectListConfig.selectList){
          if (Array.isArray(selectListConfig.selectList) && selectListConfig.selectList.length>0){
            selectedDataId = selectListConfig.selectList[0] ? selectListConfig.selectList[0].value : "";
            setSelectOptions(selectListConfig.selectList);
          } 
        }
        else if(selectListConfig.reduxDataStore && selectListConfig.reduxDataSector){
          let responseList = onLoadResponseList ? onLoadResponseList[selectListConfig.reduxDataStore] : "";
          let selectList = [];
          responseList && responseList.forEach((data)=> {
            let selectedDataId = data[selectListConfig.reduxDataSector.id];
            selectList.push({
              value: selectedDataId || '',
              label: selectListConfig.reduxDataSector.label + data[selectListConfig.reduxDataSector.value],
              status: data[selectListConfig.reduxDataSector.status]
            });
          });
          setSelectOptions(selectList);
          if (selectList.length>0){
            selectedDataId = selectList[0].value;
          }
        }      
        setContractInformation(selectedDataId);
      }
    }
  }, [content, contentData.panelsData]);

  return (
    <div>
        <CardGenerator
          key={`${`index`} element`}
          result={result}
          setContractInformation={setContractInformation}
          selectOptions={selectOptions}
          contentData={contentData}
          {...props}
        />
    </div>
  );

};

export default TreeCard;