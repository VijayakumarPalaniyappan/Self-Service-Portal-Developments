import { forEach } from "lodash";

class CreateDataLists {
  static getDataList(listCardData, mappingList, filterValue = "", constantsList) {
       
    const getParseObject = (layoutObj) => {
      let parsedObj = JSON.parse(JSON.stringify(layoutObj));
      parsedObj.list && Object.entries(parsedObj.list).map(([element, list]) => {
        (Array.isArray(list.content)) && list.content.forEach((item, index) => {
          if (item.object) {
            parsedObj.list[element].content[index] = layoutObj[item.object];
          }
          else if (item.subList) {
            (Array.isArray(item.subList.content)) && item.subList.content.forEach((subItem, subIndex) => {
              if (subItem.object) {
                parsedObj.list[element].content[index].subList.content[subIndex] = layoutObj[subItem.object];
              }
              else if (subItem.subChildList){
                (Array.isArray(subItem.subChildList.content)) && subItem.subChildList.content.forEach((subChildItem, subChileIndex) => {
                  if (subChildItem.object) {
                    parsedObj.list[element].content[index].subList.content[subIndex]
                    .subChildList.content[subChileIndex] = layoutObj[subChildItem.object];
                  }
                });
              }
            });
          }
        });
      });
      return parsedObj.list ? parsedObj.list : parsedObj ;
    }

    const getSubArrayList = (contentData, item, dataObjects) => {
      let content = contentData[item.content.subItem];
      let listContent = [];
      Array.isArray(content) && content.forEach((listItem) => {
        let listData = listItem[item.content.subContent.item];
        listContent.push([
          {
            "content": listItem[item.content.subContent.header],
            "placement": item.placement.subPlacement.header
          },
          {
            "content":  typeof listData === "boolean" ? listData ? "true" : "false"  : listData,
            "placement": item.placement.subPlacement.item
          }
        ]);
      });
      return listContent;
    }
    
    const getContentData = (item, dataObjects) => {
      let content = dataObjects ? dataObjects[item.sector] : "" ;
      if (!content && item.dataSegment){
        content = dataObjects && dataObjects[item.dataSegment] ? dataObjects[item.dataSegment][item.sector] : "";
      }

      if (item.elementor || item.html){
        if (content) {item.value = content};      
       
         return item;
      }
      if (item.constant) {
        let value = content;
        if (item.file && constantsList && constantsList[item.file]) {
          let obj = constantsList[item.file].find((o) => o.value === value);
          if (obj) value = obj['text'];
        }
        content = value;
      }
      if (item.arrayList){
        let listContent = [];
        Array.isArray(content) && content.forEach((listItem) => {
          let listData = listItem[item.content.item];
          if (typeof listData === "object") {listData = listData[item.content.sector]}  
          listContent.push([
            {
              "content": listItem[item.content.header],
              "placement": item.placement.header
            },
            {
              "content":  typeof listData === "boolean" ? listData ? "true" : "false"  : listData,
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
        content = item.content + content
      }

      if (content){
        if (Array.isArray(content)){
          content = (content.length >= item.element)?content[item.element]:content[0];
        }
      }
      else {
        content = item.content;
      }
      return ({ "content": content, "placement": item.placement });
    }   

    const getArrayList = (listItem, placement=null, dataObjects, dataSegment) => {
      let arrayList 
      (placement) ? arrayList = {content:[], placement: placement} : arrayList = {content:[]};
      listItem.forEach((arrayItem) => {
        if (dataSegment && arrayItem.length>0 && arrayItem[0].sector){
          if (Array.isArray(dataObjects[dataSegment])){
            dataObjects[dataSegment].forEach((dataObj)=>{
              populateDataOnArrayList (arrayList, arrayItem, dataObj);
            });

          }
          else{
            populateDataOnArrayList (arrayList, arrayItem, dataObjects[dataSegment]);
          }

        }else{
          let dataObj = null;
          if (dataSegment){
            dataObj = dataObjects[dataSegment];
            dataObj = Array.isArray(dataObj) ? dataObj[0] : dataObj
          }
          
          populateDataOnArrayList (arrayList, arrayItem, dataObj ? dataObj : dataObjects);
        }
      });
      return arrayList;
    }

    const populateDataOnArrayList = (arrayList, arrayItem, dataObjects) => {
      let arrayItemList =[]
      if (Array.isArray(arrayItem)){
        arrayItem.forEach((item) => {
          if (item.subList) {
            arrayItemList.push(getSubList(item.subList, dataObjects));
          }
          else if (item.subChildList) {
            arrayItemList.push(getSubChildList(item.subChildList, dataObjects));
          }
          else{
            let contentData = getContentData(item, dataObjects);
            if (Array.isArray(contentData)){
              contentData.forEach((dataObj)=>{
                arrayList.content.push(dataObj);
              });
            }
            else{
              arrayItemList.push(contentData);
            }
          }
        });
      }
      else{
        arrayItemList.push(getContentData(arrayItem, dataObjects));
      }
      if (arrayItemList.length>0){
        arrayList.content.push(arrayItemList);
      }
    }

    const getSubChildList = (listItem, dataObjects) => {
      if (Array.isArray(listItem.content)){
        return getArrayList(listItem.content, listItem.placement, dataObjects, listItem.dataSegment);
      }
      return {};
    }

    const getSubList = (listItem, dataObjects) => {
      if (Array.isArray(listItem.content)){
        return getArrayList(listItem.content, listItem.placement, dataObjects, listItem.dataSegment);
      }
      return {};
    }

    const getList = (listItem, dataObjects) => {
      let listcontent = {"content": [], "placement": listItem.placement};
      listItem.content.forEach((item) => {
        if (Array.isArray(item.content)){
          listcontent.content.push(getArrayList(item.content, item.placement, dataObjects, item.dataSegment));
        }
        else{
          listcontent.content.push(getContentData(item, dataObjects));
        }
      }); 
      return listcontent;
    }

    const generateDataList = (dataObjects, listObj) => {
      let dataList; 
      if (listObj ) {
        let parsedlayoutObj = getParseObject(listObj); 
        //dataList.placement =  parsedlayoutObj.placement;
        (Array.isArray(parsedlayoutObj)) && parsedlayoutObj.forEach((listItem) => {

        if (listItem.dataSegment){
            dataObjects = dataObjects[listItem.dataSegment] ? dataObjects[listItem.dataSegment] : dataObjects;
            dataObjects = Array.isArray(dataObjects) ? dataObjects[0] : dataObjects; 
          }

          if (Array.isArray(dataObjects) === false){ 
            dataObjects = [dataObjects]
          }
          if (listItem.content) {
            dataObjects.forEach((dataObj)=>{
              let listcontent = getList(listItem, dataObj);
              if (dataList){
                dataList = {dataList, ...listcontent}
              } 
              else{
                dataList = listcontent;
              }   
            })
          }
        });
      }
      return dataList;
    };

    const generateListCard = (dataObjects, layoutObj) => {
      let listCard = [];
      dataObjects && dataObjects.forEach((data) => {
        let noFillter = true;
        if (filterValue && filterValue !="All" && data.filterSector){
          noFillter = data[data.filterSector] == filterValue ? true : false;
        }
        if (noFillter && layoutObj && Array.isArray(layoutObj.header)){
          layoutObj.header.forEach((item) => {

            let isData = true;
            if (item.requiredDataSegment || item.requiredDataSectors){
                let reqDataObj = item.requiredDataSegment ? data[item.requiredDataSegment] : data
                if (item.requiredDataSectors && reqDataObj){
                    let noData = true;
                    item.requiredDataSectors.forEach((sector) =>{
                        if (reqDataObj[sector] && reqDataObj[sector] !== "meUndefined" ){
                            noData = false; 
                        }
                    });
                    isData = noData ? false : true
                }
            }

            if (isData){
              let listContent = {"header":{}, "dataList": {}};
              listContent.header = generateDataList(data, item.header);
              listContent.dataList = generateDataList(data, item.list);
              if (item.footer){
                listContent.footer = generateDataList(data, item.footer);
              }
              listCard.push(listContent);
            }

          })
        }
      });
      return listCard;
    }

    let dataList = generateListCard(listCardData, mappingList);
    return (dataList);

  }

  static updateSubscribedBenefits(prodAndCoverage){

    Array.isArray(prodAndCoverage) && prodAndCoverage.forEach((coverage)=>{
      let subscribedBenefits =[];
      Array.isArray(coverage.subscribedBenefits) && 
      coverage.subscribedBenefits.forEach((benefit) => {

        let benefitObj = {"name":"", "subscribed": "Subscribed", "attributes":[]}
        benefitObj.name = benefit.name;

        if (Array.isArray(benefit.benefitHistories) && benefit.benefitHistories.length>0){

          Array.isArray(benefit.benefitHistories[0].subscribedBenefitInfo.additionalDatas) &&
          benefit.benefitHistories[0].subscribedBenefitInfo.additionalDatas.forEach((attribute)=>{

            benefitObj.attributes.push({
              "fieldName": attribute.fieldName,
              "fieldValue": attribute.fieldValue
            });

          });

        }
        subscribedBenefits.push(benefitObj);
      });
      coverage.subscribedBenefits = subscribedBenefits;
    });

    return prodAndCoverage;
  }

  static updatePlanApplicable(prodAndCoverage){
    let eligibleMemberClasses = [
      {
        "name": "Plan is Applicable To",
        "member": "Member Class",
        "attributes":[]
      },
      {
        "name": "",
        "member": "Division",
        "attributes":[]
      }
    ];
    let members =[];
    let divisions =[];
    
    Array.isArray(prodAndCoverage) && Array.isArray(prodAndCoverage[0].eligibleMemberClasses) && 
    prodAndCoverage[0].eligibleMemberClasses.forEach((member)=>{
      members.push({"fieldName": "", "fieldValue": member.memberClassCode});
      divisions.push({"fieldName": "", "fieldValue": member.divisionIdentifier ? 
      member.divisionIdentifier.clientFullName : ""});
    });

    eligibleMemberClasses[0].attributes = members;
    eligibleMemberClasses[1].attributes = divisions;

    prodAndCoverage[0].eligibleMemberClasses = eligibleMemberClasses;
    return prodAndCoverage;
  }
    
  static updateCoverage(contractAndLoan){

    Array.isArray(contractAndLoan) && contractAndLoan.forEach((contract, conIndex)=>{
      let premiumList = [];
      Array.isArray(contract.premiumSchedule) && contract.premiumSchedule.forEach((premium, preIndex)=>{
        let premiumObj = {};
        Array.isArray(premium.coverage) && premium.coverage.forEach((coverage, index)=>{
          let premiumAmount =  coverage.premium ? coverage.premium.amount : 0;
          premiumObj ={...premiumObj,  ...{
            ["col"+ (index +1)]: premiumAmount, 
            ["code"+ (index +1)]:coverage.coverageCode,
            ["total"+ (index +1)]: premiumAmount + ( (preIndex == 0) ? 0 : premiumList[preIndex-1]["total" + (index+1)])
          }};
        });
        premiumList.push(premiumObj);
      });

      let itemCount = 1;
      let premiumsPerCoverage =  Array.isArray(contract.premiumSchedule) && Array.isArray(contract.premiumSchedule[0].coverage) ?
      contract.premiumSchedule[0].coverage : []
      premiumsPerCoverage.forEach((coverage, covIndex)=>{
        if (premiumList[premiumList.length - 1]["total"+(covIndex+1)] > 0){
          Array.isArray(contract.premiumSchedule) && contract.premiumSchedule.forEach((premium, preIndex)=>{
            let coverageSum = premiumList[premiumList.length - 1]["total" + (covIndex+1)];
            coverageSum = Number(coverageSum) ? Number(coverageSum) : 0;
            let premiumScheduleObj = {
              ["coverage"+ (itemCount)]:premiumList[preIndex]["col" + (covIndex+1)], 
              ["code"+ (itemCount)]:premiumList[preIndex]["code" + (covIndex+1)],
              ["total"+ (itemCount)]:coverageSum.toFixed(2)
            }
            
            contractAndLoan[conIndex].premiumSchedule[preIndex] = {
            ...contractAndLoan[conIndex].premiumSchedule[preIndex], 
            ...premiumScheduleObj}
          })
          itemCount++;
        }
      });

    });
  }
}

export default CreateDataLists;
