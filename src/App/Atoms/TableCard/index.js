import React from 'react';
import PropTypes from 'prop-types';
import './styles.css';
import { Image, Table, Tile } from '../../Atoms';
import moment from 'moment';
import { formatter } from '../../Atoms/Currency/index';

import { useSelector } from 'react-redux';
const TableCard = (props) => {
  let { cardMembers = [], result, element } = props;
  let { data: constantsList } = useSelector((storeState) => storeState.entities.constants);
  if (!cardMembers.length > 0) {
    cardMembers = element.cardMembers;
  }

  const tableRowMapper = (tableRow, data) => {
    /* function to form table using properties from form json*/

    let editedtableRow = [];
    tableRow.forEach((item) => {
      if (item.type === 'expression') {
        let valueType = (item.config && item.config.valueType) || '';
        let elementName = '';
        let { optionsname = '', className = '' } = item.config || {};
        let displayValue = eval(item.value);

        // formats date
        if (item.config && item.config.valueType === 'date' && displayValue) {
          let date = new Date(displayValue + 'T00:00:00');
          displayValue = moment(date).format(item.config.format);
        }
        //formats currency
        else if (item.valuetype === 'currency' && displayValue) {
          displayValue = formatter(item.locale, item.currency).format(displayValue);
        }

        if (optionsname && constantsList[optionsname]) {
          let obj = constantsList[optionsname].find((o) => o.value === displayValue);
          if (obj) displayValue = obj['text'];
        }

        // formats status
        if (item.config && item.config.valueType === 'status' && displayValue) {
          displayValue = (
            <Tile
              style={item.config.style}
              image={item.config.tileImage}
              value={displayValue || item.config.value}
              className={item.config.className}
            ></Tile>
          );
        }
        if (item.config && item.config.valueType === 'action' && item.name) {
          displayValue = data[item.name];
        }

        if (item.config && item.config.valueType === 'inputAction') {
          displayValue = data[item.element.name];
          valueType = 'checkBox';
          elementName = item.element.name;
          editedtableRow.push({
            className: className,
            value: displayValue,
            valueType: valueType,
            elementName: elementName,
          });
        } else {
          editedtableRow.push({ className: className, value: displayValue });
        }
        // editedtableRow.push(displayValue);
      }
    });
    return editedtableRow;
  };

  const mapTableData = (cardConfig, tableRowData) => {
    let editedRow = [];
    let resultTableArr = [];
    let tableObj = cardConfig.tableTitle ? cardConfig.tableTitle : cardConfig.tableSegment;

    if (result && result[element.title] && result[element.title][tableObj]) {
      if (cardConfig.multiLevelTable) {
        resultTableArr = result[element.title][tableObj][props.mulitpleIndex] || [];
      } else {
        resultTableArr = result[element.title][tableObj] || [];
      }
    }

    if (resultTableArr.length > 0) {
      resultTableArr.forEach((data) => {
        let row = tableRowMapper(tableRowData, data);
        if (row.length > 0) editedRow.push(row);
      });
    }
    return editedRow;
  };

  // returns true is there is data for the table
  function tableHasData(cardConfig) {
    let tableObj = cardConfig.tableTitle ? cardConfig.tableTitle : cardConfig.tableSegment;
    if (
      result &&
      result[element.title] &&
      result[element.title][tableObj] &&
      result[element.title][tableObj].length > 0
    ) {
      return true;
    }
    return false;
  }

  return (
    <>
      <>
        {cardMembers &&
          cardMembers.length > 0 &&
          cardMembers.map((data, index) => {
            let mappedContent = [];
            if (result && result[element.title]) {
              mappedContent = mapTableData(data.cardConfig, data.table.tableRowData);
            }
            // does not render the table if there is no data
            if (!tableHasData(data.cardConfig)) {
              return null;
            }
            return (
              <>
                <div className="row mb-4">
                  {' '}
                  <div className="col-lg-12">
                    <div className="d-flex align-items-start">
                      <Image
                        className={`card-header-image align-self-end`}
                        filename={data.cardConfig.tableImage}
                      />
                      <div className="align-self-end">
                        <h2
                          className={`${
                            data.cardConfig.headerClassName || 'header-text m-0 ml-3 mt-sm-4'
                          }`}
                        >
                          {data.cardConfig.displayTitle
                            ? data.cardConfig.displayTitle
                            : data.cardConfig.tableTitle}
                        </h2>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="row mb-4" key={`table ${index}`}>
                  <div className={`${data.cardConfig.bodyClassName || 'col-lg-12'}`}>
                    {data.table.tableHeader && (
                      <Table
                        key={`table ${index}`}
                        formik={props.formik}
                        formName={props.formName}
                        headers={data.table.tableHeader}
                        body={mappedContent}
                        tableParentAction={props.tableParentAction}
                        additionalFormikValue={props.additionalFormikValue}
                        setAdditionalFormikValue={props.setAdditionalFormikValue}
                      ></Table>
                    )}
                  </div>
                </div>
              </>
            );
          })}
      </>
      <></>
    </>
  );
};
TableCard.propTypes = {
  id: PropTypes.string,
};
TableCard.defaultProps = {
  id: '',
};

export default TableCard;
