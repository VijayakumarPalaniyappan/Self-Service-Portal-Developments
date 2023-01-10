import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
// import './styles.css';
import { Styles } from './styles';
import Elementor from '../../Cells/Form/Elementor';

const TreeCard = (props) => {
  const [treeCard, setTreeCard] = useState([]);
  const [placementStyleName, setPlacementStyleName] = useState([]);

  useEffect(() => {
    if (props.result['treeCard']) {
      if (
        props.result['treeCard'][props.element.title] &&
        props.result['treeCard']['placementStyle']
      ) {
        setTreeCard(props.result['treeCard'][props.element.title]);
        setPlacementStyleName(props.result['treeCard']['placementStyle']);
      }
    }
  }, [props.result.treeCard]);

  const applyCollapse = (event) => {
    let elements = document.getElementsByName('div' + event.target.id);
    if (elements) {
      if (document.getElementById(event.target.id)) {
        document.getElementById(event.target.id).classList.toggle('caret-down');
      }
      for (const element of elements) {
        if (element.style.display === 'none') {
          element.style.display = 'block';
        } else {
          element.style.display = 'none';
        }
      }
    }
  };

  const getClassName = (placementStyle) => {
    let className = placementStyleName.find((element) => element[placementStyle]);
    return className ? className[placementStyle]['placement'] : placementStyle;
  };

  //Render TreeCard's Sub Level List
  const renderSubList = (rowData, listIndex, currTreeId) => {
    let renderRowData = rowData.section.map((row, rowIndex) => {
      let treeId = '';
      let renderColumnData = row.map((col, index) => {
        if (Array.isArray(col.section)) {
          return renderSubList(col, index, treeId);
        } else {
          if (col.collapse) {
            treeId = col.value;
            if (col.elementor) {
              return (
                <div className={getClassName(col.placement)} key={`elm2 ${index} `}>
                  <div className="col-lg-1 col-sm-1">
                    <span id={treeId} className={'caret'} onClick={applyCollapse}></span>
                  </div>
                  <div className="col-lg-11 col-sm-11">
                    {' '}
                    <Elementor {...props} constantsList={props.constantsList} element={col} />{' '}
                  </div>
                </div>
              );
            } else {
              return (
                <div className={getClassName(col.placement)} key={`lst1 ${index} `}>
                  <span id={treeId} className={'caret'} onClick={applyCollapse}>
                    {col.value}
                  </span>
                </div>
              );
            }
          } else if (col.elementor) {
            return (
              <div className={getClassName(col.placement)} key={`elm2 ${index} `}>
                {' '}
                <Elementor {...props} constantsList={props.constantsList} element={col} />{' '}
              </div>
            );
          } else if (col.html) {
            return (
              <div className={getClassName(col.placement)} key={`html2 ${index} `}>
                <hr />
              </div>
            );
          }
          return (
            <div className={getClassName(col.placement)} key={`lst3 ${index} `}>
              <span>{col.text}</span>
            </div>
          );
        }
      });
      return (
        <div className="col-lg-12 col-sm-12; list-row" key={`lst2 ${rowIndex} `}>
          {renderColumnData}
        </div>
      );
    });
    return (
      <div
        name={'div' + currTreeId}
        style={{ display: currTreeId ? 'none' : 'block' }}
        className={getClassName(rowData.placement)}
        key={`hl2 ${listIndex} `}
      >
        {renderRowData}
      </div>
    );
  };

  //Render TreeCard's First Level List
  const renderTreeList = (treeList) => {
    let renderList = treeList.map((list, index) => {
      let renderRowData = list.section.map((row, rowIndex) => {
        let treeId = '';
        let renderColumnData = row.map((col, index) => {
          if (Array.isArray(col.section)) {
            return renderSubList(col, index, treeId);
          } else {
            if (col.collapse) {
              treeId = col.value;
              if (col.elementor) {
                return (
                  <div className={getClassName(col.placement)} key={`elm2 ${index} `}>
                    <div className="col-lg-1 col-sm-1">
                      <span id={treeId} className={'caret'} onClick={applyCollapse}></span>
                    </div>
                    <div className="col-lg-11 col-sm-11">
                      {' '}
                      <Elementor
                        {...props}
                        constantsList={props.constantsList}
                        element={col}
                      />{' '}
                    </div>
                  </div>
                );
              } else {
                return (
                  <div className={getClassName(col.placement)} key={`lst1 ${index} `}>
                    <span id={treeId} className={'caret'} onClick={applyCollapse}>
                      {col.value}
                    </span>
                  </div>
                );
              }
            } else if (col.elementor) {
              return (
                <div className={getClassName(col.placement)} key={`elm2 ${index} `}>
                  {' '}
                  <Elementor {...props} constantsList={props.constantsList} element={col} />{' '}
                </div>
              );
            } else if (col.html) {
              return (
                <div className={getClassName(col.placement)} key={`html2 ${index} `}>
                  <hr />
                </div>
              );
            }
            return (
              <div className={getClassName(col.placement)} key={`lst1 ${index} `}>
                <span>{col.text}</span>
              </div>
            );
          }
        });
        return (
          <div className="col-lg-12 col-sm-12 list-row" key={`lst ${rowIndex} `}>
            {renderColumnData}
          </div>
        );
      });
      return (
        <div className={getClassName(list.placement)} key={`hl ${index} `}>
          {renderRowData}
        </div>
      );
    });
    return <>{renderList}</>;
  };

  //Render TreeCard's Header
  const renderTreeCard = (treeCard) => {
    let renderList = treeCard.map((list, index) => {
      return (
        <div key={`Card ${index} `}>
          {list.treeHeader && (
            <div className={getClassName(list.treeHeader.placement)}>
              {renderTreeList(list.treeHeader.treeLayout)}
            </div>
          )}
          {list.treeBody && (
            <div className={getClassName(list.treeBody.placement)}>
              {renderTreeList(list.treeBody.treeLayout)}
            </div>
          )}
          {list.treeFooter && (
            <div className={getClassName(list.treeFooter.placement)}>
              {renderTreeList(list.treeFooter.treeLayout)}
            </div>
          )}
        </div>
      );
    });
    return <>{renderList}</>;
  };

  return (
    <>
      <Styles />
      {treeCard &&
        treeCard.length > 0 &&
        placementStyleName &&
        placementStyleName.length > 0 &&
        renderTreeCard(treeCard)}
    </>
  );
};

TreeCard.propTypes = {
  id: PropTypes.string,
  name: PropTypes.string,
};
TreeCard.defaultProps = {};

export default TreeCard;
