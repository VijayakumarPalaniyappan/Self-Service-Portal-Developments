import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { useDispatch, useSelector } from 'react-redux';
// import './styles.css';
import { Styles } from './styles';
import moment from 'moment';
import Checkbox from '../Checkbox';
import Button from '../Button';
import RadioButton from '../RadioButton';
import { RADIO_SELECTED_VALUE } from '../../../Store/Slices/EmployeeProfile';
import { CHANGE_BUTTON_WIDTH, DISABLE_PRODUCT_SELECTION } from '../../../Store/Slices/DisableButton';
import Linker from '../Linker';

const Table = (props) => {
  const {
    body = [],
    headers,
    hasWaiveCoverage,
    setOptionSelected,
    optionSelected,
    hideElement,
  } = props;


  console.log("xxxxx",headers)

  const dispatch = useDispatch();
  let [sortedClicked, setSortedClicked] = useState(false);
  let [rowElements, setRowElements] = useState();
  let [prevIndex, setPrevIndex] = useState(-1);
  let [selectedRows, setSelectedRows] = useState([]);
  const radioSelectedValue = useSelector(
    (storeState) => storeState?.employeeProfile?.radioSelectedValue
  );

  const {
    isExpandedRows = false,
    tableExpandedRow = [],
    upArrow = 'sm-arrow-up.svg',
    downArrow = 'arrow-down.svg',
    isViewRowDetails,
  } = props;


  // State variable to keep track of all the expanded rows
  // By default, nothing expanded. Hence initialized with empty array.
  const [expandedRows, setExpandedRows] = useState([]);
  // State variable to keep track which row is currently expanded.
  const [expandState, setExpandState] = useState({});
  let upArrowSrc;
  let downArrowSrc;


  try {
    upArrowSrc = require(`../../../Assets/Images/${upArrow}`).default;
  } catch (e) {
    upArrowSrc = '';
  };
  try {
    downArrowSrc = require(`../../../Assets/Images/${downArrow}`).default;
  } catch (e) {
    downArrowSrc = '';
  };

  const handleExpandRow = (event, id) => {
    const currentExpandedRows = expandedRows;
    const isRowExpanded = currentExpandedRows.includes(id);

    let obj = {};
    isRowExpanded ? (obj[id] = false) : (obj[id] = true);
    setExpandState(prevObj => {
      return { ...prevObj, ...obj }
    });

    // If the row is expanded, we are here to hide it. Hence remove
    // it from the state variable. Otherwise add to it.
    const newExpandedRows = isRowExpanded ?
      currentExpandedRows.filter(row => row !== id) :
      currentExpandedRows.concat(id);
    setExpandedRows(newExpandedRows);
  }

  const radioSelectedValueIDTheft = useSelector(
    (storeState) => storeState?.employeeProfile?.radioSelectedValueIDTheft
  );

  const radioSelectedValueLegalCoverage = useSelector(
    (storeState) => storeState?.employeeProfile?.radioSelectedValueLegalCoverage
  );

  const radioSelectedValueTravel = useSelector(
    (storeState) => storeState?.employeeProfile?.radioSelectedValueTravel
  );
  console.log("radioSelectedValue", radioSelectedValueLegalCoverage);
  const currentStep = useSelector((storeState) => storeState.stepForm.currentStep);
  useEffect(() => {
    if (currentStep == 'CoverageSelection') {
      setOptionSelected(radioSelectedValue);
    }

    if (
      currentStep == 'IdTheft' &&
      radioSelectedValueIDTheft !== '' &&
      radioSelectedValueIDTheft !== -1 &&
      radioSelectedValue !== 'Waive'
    ) {
      setOptionSelected(radioSelectedValueIDTheft);
    }
    if (currentStep == "LegalCoverage") {
      setOptionSelected(radioSelectedValueLegalCoverage)
    }

    if (
      currentStep == 'Travel' &&
      radioSelectedValueTravel !== '' &&
      radioSelectedValueTravel !== -1 &&
      radioSelectedValue !== 'Waive'
    ) {
      setOptionSelected(radioSelectedValueTravel);
    }

  }, []);

  const handleChange = () => {
    setOptionSelected('Waive');
    dispatch(CHANGE_BUTTON_WIDTH({ status: true, currentStep: currentStep }))
  };

  function sortIndex(index) {
    if (index !== prevIndex) {
      body.sort(function (cellA, cellB) {
        if (cellA[index].valueType === 'date') {
          return new Date(cellA[index].value) - new Date(cellB[index].value);
        } else if (cellA[index].valueType !== 'checkBox') {
          return cellA[index].value > cellB[index].value
            ? 1
            : cellA[index].value < cellB[index].value
              ? -1
              : 0;
        }
      });
      setPrevIndex(index);
    } else {
      body.sort(function (cellA, cellB) {
        if (cellA[index].valueType === 'date') {
          return new Date(cellB[index].value) - new Date(cellA[index].value);
        } else if (cellA[index].valueType !== 'checkBox') {
          return cellA[index].value > cellB[index].value
            ? -1
            : cellA[index].value < cellB[index].value
              ? 1
              : 0;
        }
      });
      setPrevIndex(-1);
    }

    setSortedClicked(!sortedClicked);
  }

  const handleHeaderCheck = (event) => {
    let headerCheckBox = headers.find((item) => {
      return item.valueType === 'checkBox';
    });
    if (headerCheckBox) {
      headerCheckBox.checked = event.target.checked;
    }

    body.forEach((row, rowIndex) => {
      row.forEach((cellContent, cellIndex) => {
        if (cellContent.valueType === 'checkBox') {
          cellContent.checked = event.target.checked;
        }
      });
    });
    setSortedClicked(!sortedClicked);
  };

  const handleRowCheck = (event, value) => {
    let index = event.target.id ? event.target.id.split(':') : [];
    if (index.length >= 2) {
      body[index[0]][index[1]].checked = event.target.checked;

      let headerCheckBox = headers.find((item) => {
        return item.valueType === 'checkBox';
      });
      let headerCheck = false;
      if (event.target.checked) {
        headerCheck = true;
        body.forEach((row) => {
          if (row[index[1]].checked == false) {
            headerCheck = false;
          }
        });
      }
      if (headerCheckBox) {
        headerCheckBox.checked = headerCheck;
      }
      setSortedClicked(!sortedClicked);
      let newSelectedRows = [...selectedRows];
      if (event.target.checked) {
        if (newSelectedRows.indexOf(value) === -1) {
          props.tableParentAction(event, [...newSelectedRows, value]);
          setSelectedRows([...newSelectedRows, value]);
        }
      } else {
        if (newSelectedRows.indexOf(value) > -1) {
          let key = newSelectedRows.indexOf(value);
          newSelectedRows.splice(key, 1);
          props.tableParentAction(event, [...newSelectedRows]);
          setSelectedRows([...newSelectedRows]);
        }
      }
    }
  };

  const headerElements = headers.map((header, headerIndex) => {
    // function to form table header
    if (header.valueType === 'checkBox') {
      return (
        <th
          className={`header-no-wrap colHeader ${(header.config && header.config.className) || ''}`}
          scope="col"
          style={header.config && header.config.style}
        >
          <Checkbox
            id="headerCheck"
            onChange={handleHeaderCheck}
            value={header.value}
            label={header.label}
          />
        </th>
      );
    } else {
      console.log("header", header);
      return (
        <>
          <Styles />
          <th
            className={currentStep == "LegalCoverage" && header.value != "COST PER PAY PERIOD" ? `header-no-wrap colHeader custom-style-coverage-selection ${(header.config && header.config.className) || ''
              } ` : `header-no-wrap colHeader ${(header.config && header.config.className) || ''
              } `}
            scope="col"
            style={header.config && header.config.style}
            onClick={(e) => sortIndex(headerIndex)}
          >
            {header.value || ''}
          </th>
        </>
      );
    }
  });
  useEffect(() => {
    let tableData;
    let elements = body.map((row, rowIndex) => {
      /* function to form table */
      // hasWaiveCoverage &&
      //   (row = [
      //     { className: '', value: '', valueType: 'radioButton', format: '' },
      //     { className: '', value: 'Employee Only', valueType: 'text', format: '' },
      //     { className: '', value: 'Low', valueType: 'text', format: '' },
      //     { className: '', value: '24 Hour', valueType: 'text', format: '' },
      //     { className: 'col-lg-4 ml-5', value: '$3.48', valueType: 'text', format: '' },
      //   ]);
      let key = 1;
      let rowClass;
      console.log("TESTING", row)
      const cellElements = row?.map((cellContent, cellIndex) => {
        if (cellContent.value === 'Low' || cellContent.value === 'High' || cellContent.value === 'Pro') rowClass = 'coverage-data';
        // Formats the date value
        if (cellContent.valueType === 'date' && cellContent.value) {
          let date = new Date(cellContent.value + 'T00:00:00');
          tableData = moment(date).format(cellContent.format);

          // handleRowCheck(e, cellContent.value, cellContent.elementName);
        } else if (cellContent.valueType === 'checkBox') {
          tableData = (
            <Checkbox
              id={rowIndex + ':' + cellIndex}
              key={cellIndex}
              onChange={(e) => handleRowCheck(e, cellContent.value)}
              value={cellContent.value}
              label={cellContent.label}
              checked={cellContent.checked}
            />
          );
        } else if (cellContent.valueType === 'button') {
          tableData = props.tableParentAction(cellContent, cellIndex);
          tableData = (
            <Button
              id={rowIndex + ':' + cellIndex}
              onChange={handleRowCheck}
              value={cellContent.value}
              label={cellContent.label}
              content={'Button'}
            />
          );
        } else {
          tableData = cellContent.value;
        }
        return (
          <td
            className={`table-data-no-wrap ${cellContent.className}`}
            name={cellContent.name}
            key={cellIndex}
          >
            {isExpandedRows && (cellIndex === 0) &&
              (<span className='tableExpandImg' onClick={(event) => isExpandedRows && handleExpandRow(event, rowIndex)}>{
                expandedRows.includes(rowIndex) ? (<img
                  src={upArrowSrc}
                  className=""
                  alt="upArrowSrc"
                />) : <img
                  src={downArrowSrc}
                  className=""
                  alt="downArrowSrc"
                />}</span>)}

            {tableData ? tableData : ''}
          </td>
        );
      });

      console.log("TESTING", cellElements)

      // return <tr key={rowIndex}>{cellElements}</tr>;
      return (
        <>
          <tr key={rowIndex}>
            {cellElements}
          </tr>
          {isExpandedRows && (expandState[rowIndex]) && (
            <tr><td colSpan={cellElements.length}>{tableExpandedRow[rowIndex]}</td></tr>
          )}
          {isViewRowDetails && (
            <tr>
              <td colSpan={cellElements.length}>
                {(expandState[rowIndex]) && tableExpandedRow[rowIndex]}
                <a onClick={(event) => isViewRowDetails && handleExpandRow(event, rowIndex)}>{(expandState[rowIndex]) ? 'Hide Details' : 'View Details'}</a>
                {/* <Linker to={'/enrollment/enrollmentSummary'} onClick={(event) => isExpandedRows && handleEpandRow(event, rowIndex)}>{(expandState[rowIndex]) ? 'Hide Details' : 'View Details'}</Linker> */}
              </td>
            </tr>
          )}
        </>
      );
    });
    setRowElements(elements);
  }, [body, sortedClicked, expandState, expandedRows]);
  const { tableHeaderStyle = {} } = props;
  let additionalClasses = hideElement ? 'hideElement' : ``;
  return (
    <div
      className={
        additionalClasses
          ? additionalClasses
          : `table-responsive scrollbar ${props.classNameWrapper} `
      }
    >
      {/* <table className={`table atomTable ${props.className}`}> */}
      <table
        className={
          hasWaiveCoverage
            ? `table atomCoverageTable ${props.className}`
            : `table atomTable ${props.className}`
        }
      >
        <thead>
          <tr style={tableHeaderStyle}>{headerElements}</tr>
        </thead>
        <tbody>{rowElements}</tbody>
        {hasWaiveCoverage && (
          <tr>
            <td className="atomCoverageTableRadio" colSpan={5} align="center">
              <div className="atomCoverageTableRadio">
                <input
                  className=""
                  type="radio"
                  onChange={handleChange}
                  // checked={(radioSelectedValue=="Waive" && currentStep=="CoverageSelection") || (radioSelectedValue=="Waive" && currentStep=="IdTheft")? true : optionSelected == 'Waive'}
                  // checked={radioSelectedValue=="Waive" ? true : optionSelected == 'Waive'}

                  checked={
                    (currentStep == 'CoverageSelection' && radioSelectedValue == 'Waive') ||
                      (currentStep == 'IdTheft' && radioSelectedValueIDTheft == 'Waive') || (currentStep == 'LegalCoverage' && radioSelectedValueLegalCoverage == 'Waive') || (currentStep == 'Travel' && radioSelectedValueTravel == 'Waive')
                      ? true
                      : optionSelected == 'Waive'
                  }
                />
                <span className="ml-3">Waive Coverage</span>
              </div>
            </td>
          </tr>
        )}
      </table>
    </div>
  );
};
Table.propTypes = {
  headers: PropTypes.array,
  body: PropTypes.arrayOf(PropTypes.array),
};
Table.defaultProps = {
  headers: [],
  body: [[]],
};

export default Table;
