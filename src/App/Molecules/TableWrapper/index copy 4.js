import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import './styles.css';
import { Table, Icon, RadioButton } from '../../Atoms';
import $ from 'jquery';
import { get, compact } from 'lodash';
import { useDispatch, useSelector } from 'react-redux';
import { RADIO_SELECTED_VALUE, RADIO_SELECTED_VALUE_ID_THEFT, RADIO_SELECTED_VALUE_LEGAL_COVERAGE, RADIO_SELECTED_VALUE_TRAVEL } from '../../../Store/Slices/EmployeeProfile';
import { CHANGE_BUTTON_WIDTH } from '../../../Store/Slices/DisableButton';
const TableWrapper = (props) => {
  const {
    className,
    actionsStyle,
    columns,
    content,
    editRecord,
    deleteRecord,
    element,
    formName,
    formik,
    hasActions,
    noAdditionalAction,
    hasSelectOption,
    hasWaiveCoverage,
    mobileColumns,
    mobileClassName,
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
    layoutDataMobile = {},
    tableData = '',
    hasRadioButton
  } = props;

  const {
    tableHeader,
    tableHeaderStyle,
    tableRow,
  } = multiConfig;
  console.log("PROPS",tableRow)
  console.log("%%%%%%%",tableRowMapper)
  console.log("%%%%%%%",mobilePanel)
  console.log("PROPSjj",element)
  console.log("PROPS",props)
  console.log("PROPS",layoutData)
  console.log("PROPS",tableData)
  let tableInformation = layoutData[tableData] ;
  let tableInformationMobile = layoutDataMobile[tableDataMobile] ;
  console.log("PROPS",tableInformation)
  //Code checking11
  // hasWaiveCoverage &&
  //   (tableInformation = [[], []])
  const [open, setOpenCollapse] = useState([]);
  const [optionSelected, setOptionSelected] = useState(-1)
  const radioSelectedValue = useSelector(
    (storeState) => storeState?.employeeProfile?.radioSelectedValue
  );

  const radioSelectedValueIDTheft = useSelector(
    (storeState) => storeState?.employeeProfile?.radioSelectedValueIDTheft
  );

  const radioSelectedValueLegalCoverage = useSelector(
    (storeState) => storeState?.employeeProfile?.radioSelectedValueLegalCoverage
  );

  const radioSelectedValueTravel = useSelector(
    (storeState) => storeState?.employeeProfile?.radioSelectedValueTravel
  );
  // const currentStep= useSelector((storeState) => storeState.stepForm.currentStep);

  let additionalClasses = hideElement
    ? 'hideElement'
    : ``;

  // Function to open or close collapse inside of Mobile Table
  const openCollapse = (tableKey) => {
    console.log("!!!!!!!!!!!!!", tableKey)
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
  const currentStep = useSelector((storeState) => storeState.stepForm.currentStep);
  const dispatch = useDispatch()

  useEffect(() => {

    if (currentStep == "CoverageSelection" && radioSelectedValue !== "") {
      setOptionSelected(radioSelectedValue);
    }

    else if (currentStep == "IdTheft" && radioSelectedValueIDTheft !== "") {
      setOptionSelected(radioSelectedValueIDTheft);

    }

    else if (currentStep == "LegalCoverage" && radioSelectedValueLegalCoverage !== "") {
      setOptionSelected(radioSelectedValueLegalCoverage)
    }

    else if (currentStep == "Travel" && radioSelectedValueTravel !== "") {
      setOptionSelected(radioSelectedValueTravel)
    }


    else {
      setOptionSelected(optionSelected)
    }

  }, [])
  useEffect(() => {
    if (currentStep == "CoverageSelection") {
      dispatch(RADIO_SELECTED_VALUE(optionSelected))
    }
    if (currentStep == "IdTheft") {
      dispatch(RADIO_SELECTED_VALUE_ID_THEFT(optionSelected))
    }
    if (currentStep == "LegalCoverage") {
      dispatch(RADIO_SELECTED_VALUE_LEGAL_COVERAGE(optionSelected))
    }
    if (currentStep == "Travel") {
      dispatch(RADIO_SELECTED_VALUE_TRAVEL(optionSelected))
    }
  }, [optionSelected])
  const getHeaderData = (headerArray = [], columns) => {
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
            className: '',
            style: actionsStyle,
          },
        },
      ];
    } 
    else if(noAdditionalAction) {
   

    }
    else {
      headersWithAction = [
        {
          value: '',
          config: {
            className: '',
            style: actionsStyle,
          },
        },
        ...headersWithAction,
      ];
    }
    return compact(headersWithAction);
  };

  const renderTable = () => {
    console.log("Inside Desktop")
    const tableHeaderArray = getHeaderData(tableHeader, columns);
    console.log("TABLE",tableHeaderArray)
    let optionalHeader = hasActions ? actionsHeader : ''
    const headers = createHeader(tableHeaderArray, optionalHeader);
    console.log("TABLE",headers)
    console.log("TABLE",formName)
    if (
      (formik?.touched[name] && Object.keys(formik?.touched[name]).length > 0) || (formName !== undefined )
    ) {
      console.log("Inside Desktop1")
      console.log(tableInformation)
      let tableRows = tableInformation.map((tableInfo, tableKey) => {
        let row = tableRowMapper(tableInfo, tableRow);
        console.log(hasActions);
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
                  onClick={() => deleteRecord(tableInfo.mainBuid, formName, formik)}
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
                  onChange={() => {
                    setOptionSelected(tableKey);
                    dispatch(CHANGE_BUTTON_WIDTH({ status: false, currentStep: currentStep })) //handle btn width/form
                  }
                  }
                />
              </span>
            ),
          }, ...row]

        }
        return row;
      });
      tableRows = (tableRows.length > 0 && tableRows.filter((value) => value)) || [];
      console.log('hideElement -- ', hideElement);
      return tableRows.length > 0 && (
        <Table
          headers={headers}
          className={'table-mobile-border'}
          hideElement={hideElement}
          body={tableRows}
          tableHeaderStyle={tableHeaderStyle}
          classNameWrapper={(element && element.className) || className || ''}
          hasWaiveCoverage={hasWaiveCoverage}
          setOptionSelected={setOptionSelected}
          optionSelected={optionSelected}
          currentStep={currentStep}
        />  
      );
    } 
    // else {
    //   let tableRows = tableInformation.map((tableInfo, tableKey) => {
    //     let row = tableRowMapper(tableInfo, tableRow);
    //     console.log(hasActions);
    //     if (hasActions) {
    //       row.push({
    //         className: 'd-none d-sm-table-cell',
    //         value: (
    //           <span>
    //             <Icon
    //               icon={['fas', 'pen']}
    //               onClick={() => editRecord(tableInfo.id, tableInfo.mainBuid, formName, formik, tableInfo.data, editModal)}
    //               className="action mr-2"
    //             />
    //             <Icon
    //               icon={['fas', 'trash-alt']}
    //               onClick={() => deleteRecord(tableInfo.mainBuid, formName, formik)}
    //               className="action"
    //             />
    //           </span>
    //         ),
    //       });
    //     }

    //     if (hasRadioButton) {
    //       row = [{
    //         className: 'd-none d-sm-table-cell',
    //         value: (
    //           <span>
    //             <input
    //               id={tableKey}
    //               name={row.value}
    //               value={row.value}
    //               className="form-check-radio"
    //               type="radio"
    //               checked={optionSelected == tableKey}
    //               onChange={() => {
    //                 setOptionSelected(tableKey);
    //                 dispatch(CHANGE_BUTTON_WIDTH({ status: false, currentStep: currentStep })) //handle btn width/form
    //               }
    //               }
    //             />
    //           </span>
    //         ),
    //       }, ...row]

    //     }
    //     return row;
    //   });
    //   tableRows = (tableRows.length > 0 && tableRows.filter((value) => value)) || [];
    //   console.log('hideElement -- ', hideElement);
    //   return tableRows.length > 0 && (
    //     <Table
    //       headers={headers}
    //       className={className}
    //       hideElement={hideElement}
    //       body={tableRows}
    //       tableHeaderStyle={tableHeaderStyle}
    //       classNameWrapper={(element && element.className) || { className }}
    //       hasWaiveCoverage={hasWaiveCoverage}
    //       setOptionSelected={setOptionSelected}
    //       optionSelected={optionSelected}
    //       currentStep={currentStep}
    //     />
    //   );
    // }
  };


  const renderMobileTable = () => {
    console.log("Inside Mobile")
    const tableHeaderArray = getHeaderData(tableHeader, mobileColumns);
    const tableCollapseHeaderArray = getHeaderData(tableHeader, mobilePanel);
    const headers = createHeader(tableHeaderArray, mobileActionsHeader, mobilePanel.length > 0);

    console.log("mobile header",headers)
    console.log("mobile header",formName)
    if (
      (formik?.touched[name] && Object.keys(formik?.touched[name]).length > 0) || (formName !== undefined) 
    ) {
      console.log("Inside mobile1")
      console.log("testing1",tableInformation)
      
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
                  onClick={() => deleteRecord(tableInfo.mainBuid, formName, formik)}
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

        console.log("+++++++",collapseRow)
        return collapseRow;
      });
      
      tableRows = (tableRows.length > 0 && tableRows.filter((value) => value)) || [];
              console.log("dddddd",headers)
              console.log("dddddd",tableRows)
              //Check for mobileclassName
              console.log("bbbbbbbbbb",mobileClassName)
              //Mobile fix
      let colWidthMobile = "col-3"
      return tableRows.length > 0 && (
        <div className={(additionalClasses ? additionalClasses : (element && element.mobileClassName|| mobileClassName)) || ''}>
          <div
            className='d-flex flex-wrap py-4 headerRadius'
            style={tableHeaderStyle}
          >
            {headers.map((header, key) => {
              colWidthMobile = header.mobileClassName
              console.log("dddddd",header)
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
                console.log("*********",tableHeaderArray)
                console.log("*******",tableRow)
                console.log("********",tableInfo)
                console.log("********",mobileRows)

                let rowClass = false;


                let mobileCollapseTemp = tableRowMapper(tableInfo, tableRow, tableCollapseHeaderArray);
                if (hasWaiveCoverage && mobileRows[1]?.value == 'Low' || mobileRows[1]?.value == 'High' || mobileCollapseTemp[0]?.value == 'High' || mobileCollapseTemp[0]?.value == 'Low' || mobileRows[1]?.value == 'Pro') {
                  rowClass = true
                }

                return (
                  <div className={rowClass ? 'd-flex flex-wrap col-12 py-3 px-0 mobileTableBorderBottom coverage-data' : 'd-flex flex-wrap col-12 py-3 px-0 mobileTableBorderBottom'}>
                    <div className={currentStep == "IdTheft" ? 'col-1' : 'col-2'}>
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
                      console.log("#########",mobileRows)
                      console.log("########",row)
                      return (
                        // <div className={hasWaiveCoverage&&indexRow==1?'col-4 subtitleCollapse':'col-4'}>{row && row.value}</div>
                        // <div className={hasWaiveCoverage&&indexRow==1?'col-4 subtitleCollapse': currentStep =="IdTheft" ? 'col-3':'col-4'}>{row && row.value}</div>
                        <div className={hasWaiveCoverage && indexRow == 1 ? (currentStep == "CoverageSelection" ? 'col-4 subtitleCollapse text-right ' : 'col-4 subtitleCollapse') : currentStep == "IdTheft" ? 'col-3' : colWidthMobile ? colWidthMobile : 'col-4'}>{row && row.value}</div>
                        // <div className={hasWaiveCoverage&&indexRow==1 && currentStep =="IdTheft"?'col-4 subtitleCollapse':'col-3'}>{row && row.value}</div>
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
                          onClick={() => deleteRecord(tableInfo.mainBuid, formName, formik)}
                          className="action"
                        />
                      </span>
                    </div>}
                    {mobilePanel.length > 0 && (
                      <div className='col-12 py-3 px-0' id={`collapse-${tableKey}-${tableData}`} style={hasWaiveCoverage ? { display: '' } : { display: 'none' }}>
                        <div className='d-flex flex-wrap ml-5 pl-3'>
                          {/* <div className='col-2'></div> */}
                          {mobilePanel.map((panel, panelKey) => {
                            const header = compact(tableCollapseHeaderArray.map(headInfo => {
                              if (headInfo && headInfo.id && headInfo.id === panel) return headInfo;
                            }));
                            let mobileCollapse = tableRowMapper(tableInfo, tableRow, tableCollapseHeaderArray);
                          
                            const headerInfo = (header && header.length > 0 && header[0] && header[0].value) || '';
                            const mobileClassName = (header && header.length > 0 && header[0] && header[0].mobileClassName) || '';
                            console.log("Mobile",mobileClassName)
                            const collapseInfo = (mobileCollapse && mobileCollapse.length > 0 && mobileCollapse[panelKey] && mobileCollapse[panelKey].value) || ''; 
                            console.log("wwww",collapseInfo)
                            return (
                              <div className={mobileClassName ? mobileClassName : "col-5 mb-3"}>
                                <div className='d-flex flex-column'>
                                  <span>{headerInfo}</span>
                                  <span className='subtitleCollapse' >{collapseInfo}</span>
                                </div>
                              </div>
                            )
                          })}
                          <div className='col-2'></div>
                        </div>
                      </div>
                    )}

                  </div>)
              })}
              {hasWaiveCoverage && <tr className='waive-coverage'>
                <div className='mx-5 px-4'>
                  <input
                    className="form-check-radio"
                    type="radio"
                    onChange={() => setOptionSelected('Waive')}
                    // checked={optionSelected=='Waive'}
                    checked={(currentStep == "CoverageSelection" && radioSelectedValue == "Waive" || currentStep == "IdTheft" && radioSelectedValueIDTheft == "Waive" || currentStep == "CoverageSelection" && radioSelectedValueLegalCoverage == "Waive" || currentStep == "Travel" && radioSelectedValueTravel == "Waive") ? true : optionSelected == 'Waive'}


                  />
                  <span className='ml-3'>Waive Coverage</span>
                </div>
              </tr>}
            </div>
          </div>
        </div>
      );
    } 
    
    
    
    // else {
    //   console.log("mobile header",headers)
    //   mobileDataBind(tableHeaderArray, headers, tableCollapseHeaderArray);
    // }

  };

  // function mobileDataBind(tableHeaderArray, headers, tableCollapseHeaderArray) {
  //   let tableRows = tableInformation.map((tableInfo, tableKey) => {
  //     const row = [];
  //     const collapseRow = [];
  //     console.log('Table row mapper details --> ', tableRowMapper);
  //     console.log('Hidden Element', hideElement);
  //     //row.push(...tableRowMapper(tableInfo, tableRow, tableHeaderArray));
  //     if (hasActions) {
  //       row.push({
  //         className: 'd-none d-sm-table-cell',
  //         value: (
  //           <span>
  //             <Icon
  //               icon={['fas', 'pen']}
  //               onClick={() => ''}
  //               className="action mr-2"
  //             />
  //             <Icon
  //               icon={['fas', 'trash-alt']}
  //               onClick={() => ''}
  //               className="action"
  //             />
  //           </span>
  //         ),
  //       });
  //     }
  //     if (mobilePanel.length > 0) {
  //       collapseRow.push({
  //         className: 'd-none d-sm-table-cell',
  //         value: (
  //           <span></span>
  //         ),
  //       });
  //       collapseRow.push({
  //         className: 'd-none d-sm-table-cell',
  //         value: (
  //           <div className='d-flex flex-column'>
  //             <span>Phone Number</span>
  //             <span>Email</span>
  //           </div>
  //         ),
  //       });
  //     }
  //     return collapseRow;
  //   });
  //   tableRows = (tableRows.length > 0 && tableRows.filter((value) => value)) || [];
  //   //Mobile fix
  //   let colWidthMobile = "col-4"
  //   return tableRows.length > 0 && (
  //     <div className={(additionalClasses ? additionalClasses : element && element.mobileClassName) || ''}>
  //       <div
  //         className='d-flex flex-wrap py-3 headerRadius'
  //         style={tableHeaderStyle}
  //       >
  //         {headers.map((header, key) => {
  //           colWidthMobile = header.mobileClassName
  //           return (
  //             <div
  //               className={(header && header.config && header.config.className) || 'col-2'}
  //               key={key}
  //               style={header && header.config && header.config.style}
  //             >
  //               <span className='text-uppercase'>{get(header, 'value', '')}</span>
  //             </div>
  //           )
  //         })}
  //       </div>
  //       <div className='d-flex flex-wrap mobileTableBorder'>
  //         <div className='d-flex flex-wrap'>
  //           {tableInformation.map((tableInfo, tableKey) => {
  //             const arrowIcon = open.includes(`collapse-${tableKey}`) ? 'angle-up' : 'angle-down';
  //             let mobileRows = layoutData;
  //             mobileRows = tableRowMapper(tableInfo, tableRow, tableHeaderArray);

  //             let rowClass = false;


  //             let mobileCollapseTemp = tableRowMapper(tableInfo, tableRow, tableCollapseHeaderArray);
  //             if (hasWaiveCoverage !== undefined && mobileRows !== undefined && mobileCollapseTemp !== undefined) {
  //               if (mobileRows[1]?.value == 'Low' || mobileRows[1]?.value == 'High' || mobileCollapseTemp[0]?.value == 'High' || mobileCollapseTemp[0]?.value == 'Low' || mobileRows[1]?.value == 'Pro') {
  //                 rowClass = true
  //               }
  //             }

  //             return (
  //               <div className={rowClass ? 'd-flex flex-wrap col-12 py-3 px-0 mobileTableBorderBottom coverage-data' : 'd-flex flex-wrap col-12 py-3 px-0 mobileTableBorderBottom'}>
  //                 <div className={currentStep == "IdTheft" ? 'col-1' : 'col-2'}>
  //                   {hasWaiveCoverage ? <span>  <input
  //                     id={tableKey + `-${tableData}`}
  //                     className="form-check-radio"
  //                     type="radio"
  //                     checked={optionSelected === tableKey}
  //                     onChange={() => setOptionSelected(tableKey)}
  //                   />
  //                   </span> : <span>
  //                     <Icon
  //                       icon={['fas', arrowIcon]}
  //                       onClick={() => openCollapse(tableKey + `-${tableData}`)}
  //                       className="action mr-2"
  //                     />
  //                   </span>}

  //                 </div>

  //                 {mobileRows?.map((row, indexRow) => {
  //                   return (
  //                     // <div className={hasWaiveCoverage&&indexRow==1?'col-4 subtitleCollapse':'col-4'}>{row && row.value}</div>
  //                     // <div className={hasWaiveCoverage&&indexRow==1?'col-4 subtitleCollapse': currentStep =="IdTheft" ? 'col-3':'col-4'}>{row && row.value}</div>
  //                     <div className={hasWaiveCoverage && indexRow == 1 ? (currentStep == "CoverageSelection" ? 'col-4 subtitleCollapse text-right ' : 'col-4 subtitleCollapse') : currentStep == "IdTheft" ? 'col-3' : colWidthMobile ? colWidthMobile : 'col-4'}>{row && row.value}</div>
  //                     // <div className={hasWaiveCoverage&&indexRow==1 && currentStep =="IdTheft"?'col-4 subtitleCollapse':'col-3'}>{row && row.value}</div>
  //                   )
  //                 })}
  //                 {hasActions && <div className='col-2 px-0'>
  //                   <span>
  //                     <Icon
  //                       icon={['fas', 'pen']}
  //                       onClick={() => ''}
  //                       className="action mr-2"
  //                     />
  //                     <Icon
  //                       icon={['fas', 'trash-alt']}
  //                       onClick={() => ''}
  //                       className="action"
  //                     />
  //                   </span>
  //                 </div>}
  //                 {mobilePanel.length > 0 && (
  //                   <div className='col-12 py-3 px-0' id={`collapse-${tableKey}-${tableData}`} style={hasWaiveCoverage ? { display: '' } : { display: 'none' }}>
  //                     <div className='d-flex flex-wrap ml-5 pl-3'>
  //                       {/* <div className='col-2'></div> */}
  //                       {mobilePanel.map((panel, panelKey) => {
  //                         const header = compact(tableCollapseHeaderArray.map(headInfo => {
  //                           if (headInfo && headInfo.id && headInfo.id === panel) return headInfo;
  //                         }));

  //                         {
  //                           console.log('mobilePanel.length -- ', mobilePanel.length)
  //                         }
  //                         let mobileCollapse = tableRowMapper(tableInfo, tableRow, tableCollapseHeaderArray);
  //                         const headerInfo = (header && header.length > 0 && header[0] && header[0].value) || '';
  //                         console.log('Header Info ==>', headerInfo);
  //                         const mobileClassName = (header && header.length > 0 && header[0] && header[0].mobileClassName) || '';
  //                         console.log('mobileClassName ==>', mobileClassName);
  //                         const collapseInfo = (mobileCollapse && mobileCollapse.length > 0 && mobileCollapse[panelKey] && mobileCollapse[panelKey].value) || '';
  //                         console.log('collapseInfo ==>', collapseInfo);
  //                         return (

  //                           <div className={mobileClassName ? mobileClassName : "col-5 mb-3"}>
  //                             <div className='d-flex flex-column'>
  //                               <span>{headerInfo}</span>
  //                               <span className='subtitleCollapse' >{collapseInfo}</span>
  //                             </div>
  //                           </div>
  //                         )

  //                       })}
  //                       <div className='col-2'></div>
  //                     </div>
  //                   </div>
  //                 )}

  //               </div>)
  //           })}
  //           {hasWaiveCoverage && <tr className='waive-coverage'>
  //             <div className='mx-5 px-4'>
  //               <input
  //                 className="form-check-radio"
  //                 type="radio"
  //                 onChange={() => setOptionSelected('Waive')}
  //                 // checked={optionSelected=='Waive'}
  //                 checked={(currentStep == "CoverageSelection" && radioSelectedValue == "Waive" || currentStep == "IdTheft" && radioSelectedValueIDTheft == "Waive" || currentStep == "CoverageSelection" && radioSelectedValueLegalCoverage == "Waive" || currentStep == "Travel" && radioSelectedValueTravel == "Waive") ? true : optionSelected == 'Waive'}


  //               />
  //               <span className='ml-3'>Waive Coverage</span>
  //             </div>
  //           </tr>}
  //         </div>
  //       </div>
  //     </div>
  //   );
  // }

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