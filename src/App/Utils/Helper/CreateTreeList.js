import { forEach } from "lodash";

class CreateTreeLists {
  static getTreeList(treeCardData, mappingList, filterValue = "", constantsList) {

    const cloneObj = (obj) => {
      return obj ? (JSON.parse(JSON.stringify(obj))) : obj;
    }
    
    //Called from getElementData object to create the array list of sector data 
    const getSubArrayList = (contentData, item, dataObjects) => {
      let sectorData = contentData[item.container.subItem];
      let listContent = [];
      Array.isArray(sectorData) && sectorData.forEach((listItem) => {
        let listData = listItem[item.container.subContent.item];
        listContent.push([
          {
            "text": listItem[item.container.subContent.header],
            "placement": item.placement.subPlacement.header
          },
          {
            "text":  typeof listData === "boolean" ? listData ? "true" : "false"  : listData,
            "placement": item.placement.subPlacement.item
          }
        ]);
      });
      return listContent;
    }
    
    //Get sector data for passing element from data object and then send object for text(sector data) & placement 
    const getElementData = (item, dataObjects) => {
      let sectorData = dataObjects ? dataObjects[item.sector] : "" ;
      if (!sectorData && item.dataSegment){
        sectorData = dataObjects && dataObjects[item.dataSegment] ? dataObjects[item.dataSegment][item.sector] : "";
      }
      if (item.elementor || item.html || item.collapse){
        item = cloneObj(item);
        if (item.contentSector){
          item.content = dataObjects ? dataObjects[item.contentSector] : "";
        }
        if (sectorData) {
          item.value = sectorData;
        };      
        return item;
      }
      if (item.constant) {
        let value = sectorData;
        if (item.file && constantsList && constantsList[item.file]) {
          let obj = constantsList[item.file].find((o) => o.value === value);
          if (obj) value = obj['text'];
        }
        sectorData = value;
      }
      if (item.arrayList){
        let listContent = [];
        Array.isArray(sectorData) && sectorData.forEach((listItem) => {
          let listData = listItem[item.content.item];
          if (typeof listData === "object") {listData = listData[item.content.sector]}  
          listContent.push([
            {
              "text": listItem[item.content.header],
              "placement": item.placement.header
            },
            {
              "text":  typeof listData === "boolean" ? listData ? "true" : "false"  : listData,
              "placement": item.placement.item
            }
          ]);
          if (item.content.subItem){
            let subArrayList = getSubArrayList(listItem, item, dataObjects);
            if (Array.isArray(subArrayList)){
              subArrayList.forEach((dataObj)=>{
                listContent.push(dataObj);
              });
            }
          }
        });
        return listContent;
      }
      if (item.appendText){
        sectorData = item.text + sectorData
      }
      if (sectorData){
        if (Array.isArray(sectorData)){
          sectorData = (sectorData.length >= item.element)?sectorData[item.element]:sectorData[0];
        }
      }
      else {
        sectorData = item.text;
      }
      return ({ "text": sectorData, "placement": item.placement });
    }   

    //Create and return the "section" object by calling "populateDataOnArrayList"
    // with array list text and placement json
    const getArrayList = (listItem, placement=null, dataObjects, dataSegment) => {
      let arrayList 
      (placement) ? arrayList = {section:[], placement: placement} : arrayList = {section:[]};
      let currentDataObj = dataSegment && dataObjects[dataSegment] ? dataObjects[dataSegment] : dataObjects;
      listItem.forEach((arrayItem) => {
        if (currentDataObj && arrayItem.length>0 && arrayItem[0].sector){
          if (Array.isArray(currentDataObj)){
            currentDataObj.forEach((dataObj)=>{
              populateDataOnArrayList (arrayList, arrayItem, dataObj);
            });

          }
          else{
            populateDataOnArrayList (arrayList, arrayItem, currentDataObj);
          }

        }else{
          let dataObj = Array.isArray(currentDataObj) ? currentDataObj[0] : currentDataObj;
          
          populateDataOnArrayList (arrayList, arrayItem, dataObj);
        }
      });
      return arrayList;
    }

    //Get config data for elemtent if it is end node, else if it has sub tree call the "getSubTreeLayout" function
    const populateDataOnArrayList = (arrayList, arrayItem, dataObjects) => {
      let arrayItemList =[]
      if (Array.isArray(arrayItem)){
        arrayItem.forEach((item) => {
          if (item.subTreeLayout) {
            arrayItemList.push(getSubTreeLayout(item.subTreeLayout, dataObjects));
          }
          else{
            let contentData = getElementData(item, dataObjects);
            if (Array.isArray(contentData)){
              contentData.forEach((dataObj)=>{
                arrayList.section.push(dataObj);
              });
            }
            else{
              arrayItemList.push(contentData);
            }
          }
        });
      }
      else{
        arrayItemList.push(getElementData(arrayItem, dataObjects));
      }
      if (arrayItemList.length>0){
        arrayList.section.push(arrayItemList);
      }
    }

    //Call getArrayList object by passing required parameter for sub tree layout
    const getSubTreeLayout = (listItem, dataObjects) => {
      if (listItem.section && Array.isArray(listItem.section)){
        return getArrayList(listItem.section, listItem.placement, dataObjects, listItem.dataSegment);
      }
      return {};
    }

    //Called from generateTreeList to get treeLayout object with array of JSON object with text and placement 
    const getList = (listItem, dataObjects) => {
      let listcontent = {"treeLayout": [], "placement": listItem.placement};
      listItem.treeLayout.forEach((item) => {
        if (Array.isArray(item.section)){
          listcontent.treeLayout.push(getArrayList(item.section, item.placement, dataObjects, item.dataSegment));
        }
        else{
          listcontent.treeLayout.push(getElementData(item, dataObjects));
        }
      }); 
      return listcontent;
    }

    //Loop passing header/body/footer tree and config API data object and create treeLayout object as {"treeLayout": [], "placement":""} 
    const generateTreeList = (dataObjects, listObj) => {
      let treeList; 
      if (listObj ) {
        (Array.isArray(listObj)) && listObj.forEach((listItem) => {
          if (listItem.dataSegment){
            dataObjects = dataObjects[listItem.dataSegment] ? dataObjects[listItem.dataSegment] : dataObjects;
          }
          if (Array.isArray(dataObjects) === false){ 
            dataObjects = [dataObjects]
          }
          if (listItem.treeLayout) {
            dataObjects.forEach((dataObj)=>{
              let listcontent = getList(listItem, dataObj);
              if (treeList && listcontent.treeLayout){
                 Array.isArray(listcontent.treeLayout) && listcontent.treeLayout.forEach((layoutObj)=>{
                  treeList.treeLayout.push(layoutObj);
                 });
              } 
              else{
                treeList = cloneObj(listcontent);
              }   
            })
          }
        });
      }
      return treeList;
    };

    //Loop array of API data and array of treeGroup which may have header, body & footer  of each tree.
    const generateTreeCard = (dataObjects, layoutObj) => {
      let treeCard = [];
      Array.isArray(dataObjects) && dataObjects.forEach((data) => {
        let noFillter = true;
        //If there is filter and apply filter(Only at parent data object level) 
        if (filterValue && filterValue !="All" && data.filterSector){
          noFillter = data[data.filterSector] == filterValue ? true : false;
        }
        if (noFillter && layoutObj && Array.isArray(layoutObj.treeGroup)){
          layoutObj.treeGroup.forEach((item) => {
            let listContent = {"treeHeader":null, "treeBody": null, "treeFooter":null};
            if (item.treeHeader){
              listContent.treeHeader = generateTreeList(data, item.treeHeader);
            }
            if (item.treeBody){
              listContent.treeBody = generateTreeList(data, item.treeBody);
            }
            if (item.treeFooter){
              listContent.treeFooter = generateTreeList(data, item.treeFooter);
            }
            treeCard.push(listContent);
          })
        }
      });
      return treeCard;
    }

    let treeList = generateTreeCard(treeCardData, mappingList);
    return (treeList);

  }
}

export default CreateTreeLists;
