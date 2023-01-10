import React, {useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import './styles.css';
import Elementor from '../../Cells/Form/Elementor';

const ViewListCard = (props) => {

  const [listCard, SetListCard] = useState([]);
  const [placementStyleName, SetPlacementStyleName] = useState([]);
  const [coverageListener, SetCoverageListener] = useState(false);
  const [billListener, SetBillListener] = useState(false);
  const [clientConListener, SetClientConListener] = useState(false);

  useEffect(() => {
    if (props.result["listCard"]) {
      if (props.result["listCard"][props.element.title] && props.result["listCard"]["placementStyle"]){
        SetListCard(props.result["listCard"][props.element.title]);
        SetPlacementStyleName(props.result["listCard"]["placementStyle"]);
        if (props.element.title === "prodAndCoverage" ){
          SetCoverageListener(coverageListener ? false: true);
        }
        if (props.element.title === "billDescInformation" ){
          SetBillListener(billListener ? false: true);
        }
        if (props.element.title === "contractAndLoan" ){
          SetClientConListener(clientConListener ? false: true);
        }
      }
    }
  }, [props.result.listCard]);
 
  useEffect(() => {
    let toggler = document.getElementsByClassName('caret-prod');
    let i;
    for (i = 0; i < toggler.length; i++) {
      toggler[i].onclick = function () {
        this.classList.toggle('caret-down');
        let node = this.parentNode; //node = node.parentNode;
        while (node) {
          let childNode = node.firstChild;
          if (childNode !== this && childNode.nodeType === Node.ELEMENT_NODE) {
            childNode.classList.toggle('active');
          }
          node = node.nextElementSibling || node.nextSibling;
        }
      };
    }

    toggler = document.getElementsByClassName('child-caret-prod');
    for (i = 0; i < toggler.length; i++) {
      toggler[i].onclick = function () {
        this.classList.toggle('caret-down');
        let node = this;
        while (node) {
          if (node !== this && node.nodeType === Node.ELEMENT_NODE) {
            node.classList.toggle('active');
          }
          node = node.nextElementSibling || node.nextSibling;
        }
      };
    }
  }, [coverageListener]);

  useEffect(() => {
    let toggler = document.getElementsByClassName('caret');
    let i;
    for (i = 0; i < toggler.length; i++) {
      toggler[i].onclick = function () {
        this.classList.toggle('caret-down');
        let node = this.parentNode; node = node.parentNode;
        while (node) {
          if (node !== this && node.nodeType === Node.ELEMENT_NODE) {
            node.classList.toggle('active');
          }
          node = node.nextElementSibling || node.nextSibling;
        }
      };
    }

    toggler = document.getElementsByClassName('child-caret');
    for (i = 0; i < toggler.length; i++) {
      toggler[i].onclick = function () {
        this.classList.toggle('caret-down');
        let node = this;
        while (node) {
          if (node !== this && node.nodeType === Node.ELEMENT_NODE) {
            node.classList.toggle('active');
          }
          node = node.nextElementSibling || node.nextSibling;
        }
      };
    }    
  }, [billListener]);

  useEffect(() => {
    let toggler = document.getElementsByClassName('caret-prod');
    let i;
    for (i = 0; i < toggler.length; i++) {
      toggler[i].onclick = function () {
        this.classList.toggle('caret-down');
        let node = this.parentNode; 
        while (node) {
          let childNode = node.firstChild;
          if (childNode !== this && childNode.nodeType === Node.ELEMENT_NODE) {
            childNode.classList.toggle('active');
          }
          node = node.nextElementSibling || node.nextSibling;
        }
      };
    }
  }, [clientConListener]);

  const getContentType = (contentType) => {
    let metaData = placementStyleName.find(element => element[contentType]);
    return metaData ? (metaData[contentType]["placement"]) : null;
  };

  //Render ViewListCard's End Level List 
  const renderEndNode = (rowData, listIndex) => {
    let renderRowData = rowData.content.map((row, rowIndex) => {
      let renderColumnData = row.map((col, index) => {
        if (col.elementor) {
          return (
            <div className={col.placement} key={`elm3 ${index} `}>
              {' '}
              <Elementor {...props} constantsList={props.constantsList} element={col}  value={''}  formName= "PersonalInfo"  />{' '}
            </div>
          );
        }
        else if (col.html) {
          return (
            <div className={col.placement} key={`html3 ${index} `}>
              <hr/>
            </div>
          );
        }
        return (<div className={getContentType(col.placement)} key={`lst5 ${index} `}>
          <span>{col.content}</span>
        </div>)
      });
      return (
        <div className="col-lg-12 col-sm-12; row list-row" key={`lst4 ${rowIndex} `}>
          {renderColumnData}
        </div>
      );
    });
    return (
      <div className={getContentType(rowData.placement)} key={`hl3 ${listIndex} `}>
        {renderRowData}
      </div>
    );
  };

  //Render ViewListCard's Third  Level List 
  const renderSubChildList = (rowData, listIndex) => {
    let renderRowData = rowData.content.map((row, rowIndex) => {
      let renderColumnData = row.map((col, index) => {
        if (Array.isArray(col.content)) {
          return (renderEndNode(col, index));
        }
        else {
          if (col.elementor) {
            return (
              <div className={col.placement} key={`elm2 ${index} `}>
                {' '}
                <Elementor {...props} constantsList={props.constantsList} element={col} value={''} formName= "PersonalInfo"/>{' '}
              </div>
            );
          }
          else if (col.html) {
            return (
              <div className={col.placement} key={`html2 ${index} `}>
                <hr/>
              </div>
            );
          }
          return (<div className={getContentType(col.placement)} key={`lst3 ${index} `}>
            <span>{col.content}</span>
          </div>)
        }
      });
      return (
        <div className="col-lg-12 col-sm-12; list-row" key={`lst2 ${rowIndex} `}>
          {renderColumnData}
        </div>
      );
    });
    return (
      <div className={getContentType(rowData.placement)} key={`hl2 ${listIndex} `}>
        {renderRowData}
      </div>
    );
  };

  //Render ViewListCard's Second Level List 
  const renderSubList = (rowData, listIndex) => {
    let renderRowData = rowData.content.map((row, rowIndex) => {
      let renderColumnData = row.map((col, index) => {
        if (Array.isArray(col.content)) {
          return (renderSubChildList(col, index));
        }
        else {
          if (col.elementor) {
            return (
              <div className={col.placement} key={`elm2 ${index} `}>
                {' '}
                <Elementor {...props} constantsList={props.constantsList} element={col} value={''} formName= "PersonalInfo"/>{' '}
              </div>
            );
          }
          else if (col.html) {
            return (
              <div className={col.placement} key={`html2 ${index} `}>
                <hr/>
              </div>
            );
          }
          return (<div className={getContentType(col.placement)} key={`lst3 ${index} `}>
            <span>{col.content}</span>
          </div>)
        }
      });
      return (
        <div className="col-lg-12 col-sm-12; list-row" key={`lst2 ${rowIndex} `}>
          {renderColumnData}
        </div>
      );
    });
    return (
      <div className={getContentType(rowData.placement)} key={`hl2 ${listIndex} `}>
        {renderRowData}
      </div>
    );
  };

  //Render ViewListCard's First Level List 
  const renderDataList = (dataList) => {
    let renderList = dataList.map((list, index) => {
      let renderRowData = list.content.map((row, rowIndex) => {
        let renderColumnData = row.map((col, index) => {
          if (Array.isArray(col.content)) {
            return (renderSubList(col, index));
          }
          else {
            if (col.elementor) {
              return (
                <div className={col.placement} key={`elm2 ${index} `}>
                  {' '}
                  <Elementor {...props} constantsList={props.constantsList} element={col}  value={''} formName= "PersonalInfo"/>{' '}
                </div>
              );
            }
            else if (col.html) {
              return (
                <div className={col.placement} key={`html2 ${index} `}>
                  <hr/>
                </div>
              );
            }
            return (<div className={getContentType(col.placement)} key={`lst1 ${index} `}>
              <span>{col.content}</span>
            </div>)
          }

        });
        return (
          <div className="col-lg-12 col-sm-12 list-row" key={`lst ${rowIndex} `}>
            {renderColumnData}
          </div>
        );
      });
      return (
        <div className={getContentType(list.placement)} key={`hl ${index} `}>
          {renderRowData}
        </div>
      )
    });
    return (
      <>
        {renderList}
      </>
    );
  };

  //Render ViewListCard's Header 
  const renderListCard = (listCard) => {
    let renderList = listCard.map((list, index) => {
      return (<div key={`Card ${index} `}>
        <div className={getContentType(list.header.placement)}>
          {/* <span>{list.header.content}</span> */}
          {renderDataList(list.header.content)}
        </div>
        <div className={getContentType(list.dataList.placement)}>
          {renderDataList(list.dataList.content)}
        </div>
        {list.footer && <div className={getContentType(list.footer.placement)}>
          {renderDataList(list.footer.content)}
        </div>}
      </div>)
    });
    return (
      <>
        {renderList}
      </>
    );
  };

  return (
    <>
      {listCard && listCard.length > 0 && placementStyleName && 
      placementStyleName.length > 0 && renderListCard(listCard)}
    </>
  );
};

ViewListCard.propTypes = {
  id: PropTypes.string,
  name: PropTypes.string,
};
ViewListCard.defaultProps = {

};

export default ViewListCard;