import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import './styles.css';
import { Table, Icon, RadioButton } from '../../Atoms';
import $ from 'jquery';
import { get, compact } from 'lodash';
import { useDispatch, useSelector } from 'react-redux';
import { RADIO_SELECTED_VALUE } from '../../../Store/Slices/EmployeeProfile';
const TableWrapper = (props) => {
  const {
    actionsStyle,
    columns,
    content,
    editRecord,
    deleteRecord,
    element,
    formName,
    formik,
    hasActions,
    hasSelectOption,
    hasWaiveCoverage,
    mobileColumns,
    mobilePanel,
    multiConfig = {},
    name,
    hideElement,
    tableRowMapper,
    actionsHeader = '',
    mobileActionsHeader = '',
    editKey = '',
    editModal = '',
    layoutData = {},
    tableData = '',
    hasRadioButton
  } = props;

  const {
    tableHeader,
    tableHeaderStyle,
    tableRow,
  } = multiConfig;

  let tableInformation = layoutData[tableData];
  // hasWaiveCoverage &&
  //   (tableInformation = [[], []])
  const [open, setOpenCollapse] = useState([]);
  const [optionSelected, setOptionSelected] = useState(-1)

  let additionalClasses = hideElement
    ? 'hideElement'
    : ``;

  // Function to open or close collapse inside of Mobile Table
  const openCollapse = (tableKey) => {
    $(`#collapse-${tableKey}`).toggle();
    const openArray = [];
    let filteredItems = open;
    if (!$(`#collapse-${tableKey}`).is(":hidden")) {
      openArray.push(`collapse-${tableKey}`);
    } else {
      if (open.includes(`collapse-${tableKey}`)) {
        filteredItems = filteredItems.filter(function (item) {
          return item !== `collapse-${tableKey}`
        });
      }
    }
    setOpenCollapse([...openArray, ...filteredItems]);
  }
  const dispatch = useDispatch()
  useEffect(() => {
    dispatch(RADIO_SELECTED_VALUE(optionSelected))
  }, [optionSelected])
  const getHeaderData = (headerArray, columns) => {
    const newHeaderArray = headerArray.map(header => {
      if (header && header.id && columns.includes(header.id)) return header;
    });
    return newHeaderArray || [];
  };

  const createHeader = (headerArray, actionsTitle = '', hasMobilePanel = false) => {
    let headersWithAction = [];
    if (hasMobilePanel) {
      headersWithAction = [
        {
          value: '',
          config: {
            className: '',
            style: actionsStyle,
          },
        }
      ];
    }
    headersWithAction = [...headersWithAction, ...headerArray];
    if (hasActions) {
      headersWithAction = [
        ...headersWithAction,
        {
          value: actionsTitle,
          config: {
            className: 'd-none d-sm-table-cell',
            style: actionsStyle,
          },
        },
      ];
    } else {
      // headersWithAction = [
      //   {
      //     value: '',
      //     config: {
      //       className: 'd-none d-sm-table-cell',
      //       style: actionsStyle,
      //     },
      //   },
      //   ...headersWithAction,
      // ];
    }
    return compact(headersWithAction);
  };
  const renderTable = () => {
    const tableHeaderArray = getHeaderData(tableHeader, columns);
    let optionalHeader = hasActions ? actionsHeader : ''
    const headers = createHeader(tableHeaderArray, optionalHeader);
    if (
      (formik?.touched[name] && Object.keys(formik?.touched[name]).length > 0) ||
      content.forms[formName].viewConentOnly
    ) {
      let tableRows = tableInformation.map((tableInfo, tableKey) => {
        let row = tableRowMapper(tableInfo, tableRow);
        if (hasActions) {
          row.push({
            className: 'd-none d-sm-table-cell',
            value: (
              <span>
                <Icon
                  icon={['fas', 'pen']}
                  onClick={() => editRecord(tableInfo.id, tableInfo.mainBuid, formName, formik, tableInfo.data, editModal)}
                  className="action mr-2"
                />
                <Icon
                  icon={['fas', 'trash-alt']}
                  onClick={() => deleteRecord(tableInfo.mainBuid)}
                  className="action"
                />
              </span>
            ),
          });
        }

        if (hasRadioButton) {
          row = [{
            className: 'd-none d-sm-table-cell',
            value: (
              <span>
                <input
                  id={tableKey}
                  name={row.value}
                  value={row.value}
                  className="form-check-radio"
                  type="radio"
                  checked={optionSelected == tableKey}
                  onChange={() => setOptionSelected(tableKey)}
                />
              </span>
            ),
          }, ...row]

        }
        return row;
      });
      tableRows = (tableRows.length > 0 && tableRows.filter((value) => value)) || [];
      return tableRows.length > 0 && (
        <Table
          headers={headers}
          className={'table-mobile-border'}
          hideElement={hideElement}
          body={tableRows}
          tableHeaderStyle={tableHeaderStyle}
          classNameWrapper={(element && element.className) || ''}
          hasWaiveCoverage={hasWaiveCoverage}
          setOptionSelected={setOptionSelected}
          optionSelected={optionSelected}
        />
      );
    }
  };

  const renderMobileTable = () => {
    const tableHeaderArray = getHeaderData(tableHeader, mobileColumns);
    const tableCollapseHeaderArray = getHeaderData(tableHeader, mobilePanel);
    const headers = createHeader(tableHeaderArray, mobileActionsHeader, mobilePanel.length > 0);
    if (
      (formik?.touched[name] && Object.keys(formik?.touched[name]).length > 0) ||
      content.forms[formName].viewConentOnly
    ) {
      let tableRows = tableInformation.map((tableInfo, tableKey) => {
        const row = [];
        const collapseRow = [];
        row.push(...tableRowMapper(tableInfo, tableRow, tableHeaderArray));
        if (hasActions) {
          row.push({
            className: 'd-none d-sm-table-cell',
            value: (
              <span>
                <Icon
                  icon={['fas', 'pen']}
                  onClick={() => editRecord(tableInfo.id, tableInfo.mainBuid, formName, formik, tableInfo.data, editModal)}
                  className="action mr-2"
                />
                <Icon
                  icon={['fas', 'trash-alt']}
                  onClick={() => deleteRecord(tableInfo.mainBuid)}
                  className="action"
                />
              </span>
            ),
          });
        }
        if (mobilePanel.length > 0) {
          collapseRow.push({
            className: 'd-none d-sm-table-cell',
            value: (
              <span></span>
            ),
          });
          collapseRow.push({
            className: 'd-none d-sm-table-cell',
            value: (
              <div className='d-flex flex-column'>
                <span>Gender</span>
                <span>Male</span>
              </div>
            ),
          });
        }
        return collapseRow;
      });
      tableRows = (tableRows.length > 0 && tableRows.filter((value) => value)) || [];

      return tableRows.length > 0 && (
        <div className={(additionalClasses ? additionalClasses : element && element.mobileClassName) || ''}>
          <div
            className='d-flex flex-wrap py-3 headerRadius'
            style={tableHeaderStyle}
          >
            {headers.map((header, key) => {
              return (
                <div
                  className={(header && header.config && header.config.className) || 'col-2'}
                  key={key}
                  style={header && header.config && header.config.style}
                >
                  <span className='text-uppercase'>{get(header, 'value', '')}</span>
                </div>
              )
            })}
          </div>
          <div className='d-flex flex-wrap mobileTableBorder'>
            <div className='d-flex flex-wrap'>
              {tableInformation.map((tableInfo, tableKey) => {
                const arrowIcon = open.includes(`collapse-${tableKey}`) ? 'angle-up' : 'angle-down';
                let mobileRows = tableRowMapper(tableInfo, tableRow, tableHeaderArray);
                let rowClass = false;
                if (hasWaiveCoverage && mobileRows[1]?.value == 'Low' || mobileRows[1]?.value == 'High') {
                  rowClass = true
                }
                return (
                  <div className={rowClass ? 'd-flex flex-wrap col-12 py-3 px-0 mobileTableBorderBottom coverage-data' : 'd-flex flex-wrap col-12 py-3 px-0 mobileTableBorderBottom'}>
                    <div className='col-2'>
                      {hasWaiveCoverage ? <span>  <input
                        id={tableKey + `-${tableData}`}
                        className="form-check-radio"
                        type="radio"
                        checked={optionSelected === tableKey}
                        onChange={() => setOptionSelected(tableKey)}
                      />
                      </span> : <span>
                        <Icon
                          icon={['fas', arrowIcon]}
                          onClick={() => openCollapse(tableKey + `-${tableData}`)}
                          className="action mr-2"
                        />
                      </span>}

                    </div>

                    {mobileRows.map((row, indexRow) => {
                      return (
                        <div className={hasWaiveCoverage && indexRow == 1 ? 'col-4 subtitleCollapse' : 'col-4'}>{row && row.value}</div>
                      )
                    })}
                    {hasActions && <div className='col-2 px-0'>
                      <span>
                        <Icon
                          icon={['fas', 'pen']}
                          onClick={() => editRecord(tableInfo.id, tableInfo.mainBuid, formName, formik, tableInfo.data, editModal)}
                          className="action mr-2"
                        />
                        <Icon
                          icon={['fas', 'trash-alt']}
                          onClick={() => deleteRecord(tableInfo.mainBuid)}
                          className="action"
                        />
                      </span>
                    </div>}
                    <div className='col-12 py-3 px-0' id={`collapse-${tableKey}-${tableData}`} style={hasWaiveCoverage ? { display: '' } : { display: 'none' }}>
                      <div className='d-flex flex-wrap ml-5 pl-3'>
                        {/* <div className='col-2'></div> */}
                        {mobilePanel.map((panel, panelKey) => {
                          const header = compact(tableCollapseHeaderArray.map(headInfo => {
                            if (headInfo && headInfo.id && headInfo.id === panel) return headInfo;
                          }));
                          let mobileCollapse = tableRowMapper(tableInfo, tableRow, tableCollapseHeaderArray);
                          const headerInfo = (header && header.length > 0 && header[0] && header[0].value) || '';
                          const collapseInfo = (mobileCollapse && mobileCollapse.length > 0 && mobileCollapse[panelKey] && mobileCollapse[panelKey].value) || '';
                          return (
                            <>
                              {/* {(panelKey % 2 == 0) && <div className='col-2'></div>} */}
                              <div className='col-5 mb-3'>
                                <div className='d-flex flex-column'>
                                  <span>{headerInfo}</span>
                                  <span className='subtitleCollapse' >{collapseInfo}</span>
                                </div>
                              </div>
                            </>
                          )
                        })}
                        {/* <div className='col-2'></div> */}
                      </div>
                    </div>
                  </div>)
              })}
              {hasWaiveCoverage && <tr className='waive-coverage'>
                <div className='mx-5 px-4'>
                  <input
                    className="form-check-radio"
                    type="radio"
                    onChange={() => setOptionSelected('Waive')}
                    checked={optionSelected == 'Waive'}
                  />
                  <span className='ml-3'>Waive Coverage</span>
                </div>
              </tr>}
            </div>
          </div>
        </div>
      );
    }
  };

  return (
    <div className="addMultiple py-3">
      {renderTable()}
      {renderMobileTable()}
    </div>
  );
};

TableWrapper.propTypes = {
  elements: PropTypes.array,
  updateFormData: PropTypes.func,
  tableRowMapper: PropTypes.func,
  multiConfig: PropTypes.object,
  hasActions: PropTypes.bool,
  actionsStyle: PropTypes.object,
  columns: PropTypes.array,
  mobileColumns: PropTypes.array,
  mobilePanel: PropTypes.array,
};
TableWrapper.defaultProps = {
  elements: {},
  tableHeaders: [],
  setAllFormData: () => { },
  tableRowMapper: () => { },
  multiConfig: {},
  hasActions: true,
  actionsStyle: {},
  columns: [],
  mobileColumns: [],
  mobilePanel: [],
};

export default TableWrapper;