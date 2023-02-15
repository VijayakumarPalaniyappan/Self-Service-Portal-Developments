import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import './styles.css';
import { Table, Icon, RadioButton } from '../../Atoms';
import $ from 'jquery';
import { get, compact } from 'lodash';
import { useDispatch, useSelector } from 'react-redux';
import {
  RADIO_SELECTED_VALUE,
  RADIO_SELECTED_VALUE_ID_THEFT,
  RADIO_SELECTED_VALUE_LEGAL_COVERAGE,
  RADIO_SELECTED_VALUE_TRAVEL,
  // RADIO_SELECTED_VALUE_PET_ASSURE,
  // RADIO_SELECTED_VALUE_ID_PETPLUS,
  // RADIO_SELECTED_VALUE_CRITICAL_ILLNESS,
  // RADIO_SELECTED_VALUE_HOSPITAL_INDEMNITY,
  // UPDATE_CART_ITEM 
} from '../../../Store/Slices/EmployeeProfile';
import { CHANGE_BUTTON_WIDTH } from '../../../Store/Slices/DisableButton';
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
    hasRadioButton,
  } = props;
  const { tableHeader, tableHeaderStyle, tableRow } = multiConfig;

  let tableInformation = layoutData[tableData];
  //Code checking11
  // hasWaiveCoverage &&
  //   (tableInformation = [[], []])
  const [open, setOpenCollapse] = useState([]);
  const [optionSelected, setOptionSelected] = useState(-1);
  const radioSelectedValue = useSelector(
    (storeState) => storeState?.employeeProfile?.radioSelectedValue
  );

  const radioSelectedValueIDTheft = useSelector(
    (storeState) => storeState?.employeeProfile?.radioSelectedValueIDTheft
  );

  const radioSelectedValuePetPlus = useSelector(
    (storeState) => storeState?.employeeProfile?.radioSelectedValuePetPlus
  );

  const radioSelectedValueLegalCoverage = useSelector(
    (storeState) => storeState?.employeeProfile?.radioSelectedValueLegalCoverage
  );
  const radioSelectedValuePetAssure = useSelector(
    (storeState) => storeState?.employeeProfile?.radioSelectedValuePetAssure
  );
  const radioSelectedValueTravel = useSelector(
    (storeState) => storeState?.employeeProfile?.radioSelectedValueTravel
  );
  const radioSelectedValueCriticalIllness = useSelector(
    (storeState) => storeState?.employeeProfile?.radioSelectedValueCriticalIllness
  );
  const radioSelectedValueHospitalIndemnity = useSelector(
    (storeState) => storeState?.employeeProfile?.radioSelectedValueHospitalIndemnity
  );
  // const currentStep= useSelector((storeState) => storeState.stepForm.currentStep);

  let additionalClasses = hideElement ? 'hideElement' : ``;

  // Function to open or close collapse inside of Mobile Table
  const openCollapse = (tableKey) => {
    $(`#collapse-${tableKey}`).toggle();
    const openArray = [];
    let filteredItems = open;
    if (!$(`#collapse-${tableKey}`).is(':hidden')) {
      openArray.push(`collapse-${tableKey}`);
    } else {
      if (open.includes(`collapse-${tableKey}`)) {
        filteredItems = filteredItems.filter(function (item) {
          return item !== `collapse-${tableKey}`;
        });
      }
    }
    setOpenCollapse([...openArray, ...filteredItems]);
  };
  const currentStep = useSelector((storeState) => storeState.stepForm.currentStep);
  const {dependentsCoverageList, dependentsIDTheftCoverageList, dependentsCriticalIllnessCoverageList, dependentsLegalCoverageList, dependentsPetAssureList, dependentsTravelCoverageList, dependentsPetPlusList,dependentsHospitalIndemnityCoverageList} = useSelector((storeState) => storeState.employeeProfile);
  const dispatch = useDispatch();

  useEffect(() => {
    if (currentStep == 'CoverageSelection' && radioSelectedValue !== '') {
      setOptionSelected(radioSelectedValue);
    } else if (currentStep == 'IdTheft' && radioSelectedValueIDTheft !== '') {
      setOptionSelected(radioSelectedValueIDTheft);
    } else if (currentStep == 'LegalCoverage' && radioSelectedValueLegalCoverage !== '') {
      setOptionSelected(radioSelectedValueLegalCoverage);
    } else if (currentStep == 'Travel' && radioSelectedValueTravel !== '') {
      setOptionSelected(radioSelectedValueTravel);
    } else if (currentStep == 'PetAssure' && radioSelectedValuePetAssure !== '') {
      setOptionSelected(radioSelectedValuePetAssure);
    } else if (currentStep == 'PetPlus' && radioSelectedValuePetPlus !== '') {
      setOptionSelected(radioSelectedValuePetPlus);
    } 
    else if(currentStep == "CriticalIllness" && radioSelectedValueCriticalIllness!==""){
      setOptionSelected(radioSelectedValueCriticalIllness)
    }
    else if(currentStep == "HospitalIndemnity" && radioSelectedValueHospitalIndemnity!==""){
      setOptionSelected(radioSelectedValueHospitalIndemnity)
    }


    else {
      setOptionSelected(optionSelected);
    }
  }, []);
 
 
  useEffect(() => {
    if (currentStep == 'CoverageSelection') {
      dispatch(RADIO_SELECTED_VALUE(optionSelected));
      // dispatch(
      //   UPDATE_CART_ITEM({
      //     id: props.currentStep,
      //     name: props.formData?.accidentInsurance,
      //     radioSelectedValue: optionSelected,
      //     coverageList: dependentsCoverageList,
      //   })
      // );
    }
    if (currentStep == 'IdTheft') {
      dispatch(RADIO_SELECTED_VALUE_ID_THEFT(optionSelected));
      // dispatch(
      //   UPDATE_CART_ITEM({
      //     id: props.currentStep,
      //     name: props.formData?.accidentInsurance,
      //     radioSelectedValue: optionSelected,
      //     coverageList: dependentsIDTheftCoverageList,
      //   })
      // );
    }
    if (currentStep == 'LegalCoverage') {
      dispatch(RADIO_SELECTED_VALUE_LEGAL_COVERAGE(optionSelected));
      // dispatch(
      //   UPDATE_CART_ITEM({
      //     id: props.currentStep,
      //     name: props.formData?.accidentInsurance,
      //     radioSelectedValue: optionSelected,
      //     coverageList: dependentsLegalCoverageList,
      //   })
      // );
    }
    if (currentStep == 'Travel') {
      dispatch(RADIO_SELECTED_VALUE_TRAVEL(optionSelected));
      // dispatch(
      //   UPDATE_CART_ITEM({
      //     id: props.currentStep,
      //     name: props.formData?.accidentInsurance,
      //     radioSelectedValue: optionSelected,
      //     coverageList: dependentsTravelCoverageList,
      //   })
      // );
    }
    // if (currentStep == 'PetPlus') {
    //   dispatch(RADIO_SELECTED_VALUE_ID_PETPLUS(optionSelected));
    //   // dispatch(
    //   //   UPDATE_CART_ITEM({
    //   //     id: props.currentStep,
    //   //     name: props.formData?.PetPlus,
    //   //     radioSelectedValue: optionSelected,
    //   //     coverageList: dependentsPetPlusList,
    //   //   })
    //   // );
    // }
    // if (currentStep == 'PetAssure') {
    //   dispatch(RADIO_SELECTED_VALUE_PET_ASSURE(optionSelected));
    //   // dispatch(
    //   //   UPDATE_CART_ITEM({
    //   //     id: props.currentStep,
    //   //     name: props.formData?.petAssure,
    //   //     radioSelectedValue: optionSelected,
    //   //     coverageList: dependentsPetAssureList,
    //   //   })
    //   // );
    // }
    // if (currentStep == 'CriticalIllness') {
    //   dispatch(RADIO_SELECTED_VALUE_CRITICAL_ILLNESS(optionSelected));
    //   // dispatch(
    //   //   UPDATE_CART_ITEM({
    //   //     id: props.currentStep,
    //   //     name: props.formData?.accidentInsurance,
    //   //     radioSelectedValue: optionSelected,
    //   //     coverageList: dependentsCriticalIllnessCoverageList,
    //   //   })
    //   // );
    // }
    // if(currentStep == "HospitalIndemnity"){
    //   dispatch(RADIO_SELECTED_VALUE_HOSPITAL_INDEMNITY(optionSelected))
    //   // dispatch(UPDATE_CART_ITEM({id: props.currentStep, name: props.formData?.hospitalIndemnity, radioSelectedValue: optionSelected, dependentList: dependentsHospitalIndemnityCoverageList }))
    // }
  }, [optionSelected]);

  const getHeaderData = (headerArray, columns) => {
    const newHeaderArray = headerArray.map((header) => {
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
        },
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
      headersWithAction = [
        {
          value: '',
          config: {
            className: 'd-none d-sm-table-cell',
            style: actionsStyle,
          },
        },
        ...headersWithAction,
      ];
    }
    return compact(headersWithAction);
  };
  const renderTable = () => {
    const tableHeaderArray = getHeaderData(tableHeader, columns);
    let optionalHeader = hasActions ? actionsHeader : '';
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
                  onClick={() =>
                    editRecord(
                      tableInfo.id,
                      tableInfo.mainBuid,
                      formName,
                      formik,
                      tableInfo.data,
                      editModal
                    )
                  }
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
          row = [
            {
              className:
                currentStep == 'PetAssure' || currentStep == 'PetPlus'
                  ? 'd-none d-sm-table-cell pet-table-allign'
                  : 'd-none d-sm-table-cell',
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
                      dispatch(CHANGE_BUTTON_WIDTH({ status: false, currentStep: currentStep })); //handle btn width/form
                    }}
                  />
                </span>
              ),
            },
            ...row,
          ];
        }
        return row;
      });
      tableRows = (tableRows.length > 0 && tableRows.filter((value) => value)) || [];
      return (
        tableRows.length > 0 && (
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
            currentStep={currentStep}
          />
        )
      );
    }
  };

  const renderMobileTable = () => {
    const tableHeaderArray = getHeaderData(tableHeader, mobileColumns);
    const tableCollapseHeaderArray = getHeaderData(tableHeader, mobilePanel);
    const headers = createHeader(tableHeaderArray, mobileActionsHeader, mobilePanel.length > 0);
    if (
      (formik.touched[name] && Object.keys(formik.touched[name]).length > 0) ||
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
                  onClick={() =>
                    editRecord(
                      tableInfo.id,
                      tableInfo.mainBuid,
                      formName,
                      formik,
                      tableInfo.data,
                      editModal
                    )
                  }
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
            value: <span></span>,
          });
          collapseRow.push({
            className: 'd-none d-sm-table-cell',
            value: (
              <div className="d-flex flex-column">
                <span>Gender</span>
                <span>Male</span>
              </div>
            ),
          });
        }
        return collapseRow;
      });
      tableRows = (tableRows.length > 0 && tableRows.filter((value) => value)) || [];
      //Mobile fix
      let colWidthMobile = 'col-4';
      return (
        tableRows.length > 0 && (
          <div
            className={
              (additionalClasses ? additionalClasses : element && element.mobileClassName) || ''
            }
          >
            <div className="d-flex flex-wrap py-3 headerRadius" style={tableHeaderStyle}>
              {headers.map((header, key) => {
                colWidthMobile = header.mobileClassName;
                return (
                  <div
                    className={
                      currentStep == 'PetAssure' || currentStep == 'PetPlus'
                        ? ' pet-cost-per-day '
                        : currentStep == 'CoverageSelection'
                        ? (header && header.config && header.config.className) || 'col-1'
                        : (header && header.config && header.config.className) || 'col-2'
                    }
                    key={key}
                    style={header && header.config && header.config.style}
                  >
                    <span className="text-uppercase">{get(header, 'value', '')}</span>
                  </div>
                );
              })}
            </div>
            <div className="d-flex flex-wrap mobileTableBorder">
              <div className="d-flex flex-wrap">
                {tableInformation.map((tableInfo, tableKey) => {
                  const arrowIcon = open.includes(`collapse-${tableKey}`)
                    ? 'angle-up'
                    : 'angle-down';
                  let mobileRows = tableRowMapper(tableInfo, tableRow, tableHeaderArray);

                  let rowClass = false;

                  let mobileCollapseTemp = tableRowMapper(
                    tableInfo,
                    tableRow,
                    tableCollapseHeaderArray
                  );
                  if (
                    (hasWaiveCoverage && mobileRows[1]?.value == 'Low') ||
                    mobileRows[1]?.value == 'High' ||
                    mobileCollapseTemp[0]?.value == 'High' ||
                    mobileCollapseTemp[0]?.value == 'Low' ||
                    mobileRows[1]?.value == 'Pro' ||
                    mobileRows[1]?.value == '$15,000.00'
                  ) {
                    rowClass = true;
                  }

                  return (
                    <div
                      className={
                        rowClass
                          ? 'd-flex flex-wrap col-12 py-3 px-0 mobileTableBorderBottom coverage-data'
                          : 'd-flex flex-wrap col-12 py-3 px-0 mobileTableBorderBottom'
                      }
                    >
                      <div
                        className={
                          currentStep == 'IdTheft' ||
                          currentStep == 'CoverageSelection' ||
                          currentStep == 'CriticalIllness' ||
                          currentStep == 'PetAssure' ||
                          currentStep == 'PetPlus'
                            ? 'col-1'
                            : 'col-2'
                        }
                      >
                        {hasWaiveCoverage ? (
                          <span>
                            {' '}
                            <input
                              id={tableKey}
                              className="form-check-radio"
                              type="radio"
                              checked={optionSelected === tableKey}
                              onChange={() => setOptionSelected(tableKey)}
                            />
                          </span>
                        ) : (
                          <span>
                            <Icon
                              icon={['fas', arrowIcon]}
                              onClick={() => openCollapse(tableKey)}
                              className="action mr-2"
                            />
                          </span>
                        )}
                      </div>

                      {mobileRows.map((row, indexRow) => {
                        return (
                          // <div className={hasWaiveCoverage&&indexRow==1?'col-4 subtitleCollapse':'col-4'}>{row && row.value}</div>
                          // <div className={hasWaiveCoverage&&indexRow==1?'col-4 subtitleCollapse': currentStep =="IdTheft" ? 'col-3':'col-4'}>{row && row.value}</div>
                          <div
                            className={
                              hasWaiveCoverage && indexRow == 1
                                ? currentStep == 'PetAssure' || currentStep == 'PetPlus'
                                  ? 'col-6 col-lg-3 col-md-3 pet-mobile subtitleCollapse'
                                  : currentStep == 'CoverageSelection'
                                  ? 'col-5 subtitleCollapse text-right '
                                  : 'col-4 subtitleCollapse'
                                : currentStep == 'IdTheft'
                                ? 'col-3'
                                : colWidthMobile
                                ? colWidthMobile
                                : 'col-4'
                            }
                          >
                            {row && row.value}
                          </div>
                          // <div className={hasWaiveCoverage&&indexRow==1 && currentStep =="IdTheft"?'col-4 subtitleCollapse':'col-3'}>{row && row.value}</div>
                        );
                      })}
                      {hasActions && (
                        <div className="col-2 px-0">
                          <span>
                            <Icon
                              icon={['fas', 'pen']}
                              onClick={() =>
                                editRecord(
                                  tableInfo.id,
                                  tableInfo.mainBuid,
                                  formName,
                                  formik,
                                  tableInfo.data,
                                  editModal
                                )
                              }
                              className="action mr-2"
                            />
                            <Icon
                              icon={['fas', 'trash-alt']}
                              onClick={() => deleteRecord(tableInfo.mainBuid, formName, formik)}
                              className="action"
                            />
                          </span>
                        </div>
                      )}
                      {mobilePanel.length > 0 && (
                        <div
                          className="col-12 py-3 px-0"
                          id={`collapse-${tableKey}`}
                          style={hasWaiveCoverage ? { display: '' } : { display: 'none' }}
                        >
                          <div className="d-flex flex-wrap">
                            <div
                              className={currentStep == 'CoverageSelection' ? 'col-1' : 'col-2'}
                            ></div>
                            {mobilePanel.map((panel, panelKey) => {
                              const header = compact(
                                tableCollapseHeaderArray.map((headInfo) => {
                                  if (headInfo && headInfo.id && headInfo.id === panel)
                                    return headInfo;
                                })
                              );
                              let mobileCollapse = tableRowMapper(
                                tableInfo,
                                tableRow,
                                tableCollapseHeaderArray
                              );
                              const headerInfo =
                                (header && header.length > 0 && header[0] && header[0].value) || '';
                              const mobileClassName =
                                (header &&
                                  header.length > 0 &&
                                  header[0] &&
                                  header[0].mobileClassName) ||
                                '';
                              const collapseInfo =
                                (mobileCollapse &&
                                  mobileCollapse.length > 0 &&
                                  mobileCollapse[panelKey] &&
                                  mobileCollapse[panelKey].value) ||
                                '';
                              return (
                                <div className={mobileClassName ? mobileClassName : 'col-4'}>
                                  <div className="d-flex flex-column">
                                    <span>{headerInfo}</span>
                                    <span className="subtitleCollapse">{collapseInfo}</span>
                                  </div>
                                </div>
                              );
                            })}
                            <div className="col-2"></div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
                {hasWaiveCoverage && (
                  <tr className="waive-coverage">
                    <div className="mx-5 px-4">
                      <input
                        className="form-check-radio"
                        type="radio"
                        onChange={() => setOptionSelected('Waive')}
                        // checked={optionSelected=='Waive'}
                        checked={
                          (currentStep == 'CoverageSelection' && radioSelectedValue == 'Waive') ||
                          (currentStep == 'IdTheft' && radioSelectedValueIDTheft == 'Waive') ||
                          (currentStep == 'PetAssure' && radioSelectedValuePetAssure == 'Waive') ||
                          (currentStep == 'LegalCoverage' &&
                            radioSelectedValueLegalCoverage == 'Waive') ||
                          (currentStep == 'Travel' && radioSelectedValueTravel == 'Waive')||
                          (currentStep=="CriticalIllness" && radioSelectedValueCriticalIllness=="Waive")

                            ? true
                            : optionSelected == 'Waive'
                        }
                      />
                      <span className="ml-3">Waive Coverage</span>
                    </div>
                  </tr>
                )}
              </div>
            </div>
          </div>
        )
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
  setAllFormData: () => {},
  tableRowMapper: () => {},
  multiConfig: {},
  hasActions: true,
  actionsStyle: {},
  columns: [],
  mobileColumns: [],
  mobilePanel: [],
};

export default TableWrapper;
