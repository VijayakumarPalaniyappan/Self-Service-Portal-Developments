import React from 'react';
import PropTypes from 'prop-types';
// import './styles.css';
import { Styles } from './styles';
import { useDispatch, useSelector } from 'react-redux';
// import Table from '../../Atoms'
import { Table, Banner, Button, Collapse } from '../../Atoms';
import classes from './styles.module.css';

const ProductTable = (props) => {
  const {
    elements,
    content,
  } = props;


  const dispatch = useDispatch();

  const { isReadOnly = false } = props;


  const finalElements = [];

  const getElements = () => {
    let i = 0;
    elements.forEach(() => {
      console.log(elements[i].id);
      if (elements[i].id === 'productAccidentInsurance' || elements[i].id === 'productCriticalIllness') {
        finalElements.push(
          <Banner>
            <div className={classes.card}>
              <div className={classes.cardHeader}>
                <div className={classes.title}>{elements[i]?.content?.title}</div>
                {!isReadOnly && <Button className={classes.Button}>Edit</Button>}
              </div>

              <div>
                {elements[i]?.content?.tables?.map((table, index) => {
                  let tableExpandedRow = table?.multiConfig?.tableExpandedRow?.map((expandedRow) => {
                    return (
                      <div key={expandedRow.id}>
                        <h6>{expandedRow.value}</h6>
                        <p>firstName:John Barret</p>
                        <p>PERCENTAGEOFALLOCATION: 50%</p>
                      </div>
                    );
                  });
                  return (
                    <Table
                      className={classes.table}
                      key={table.tableId + index}
                      headers={table.multiConfig.tableHeader}
                      body={table.multiConfig.tableRow}
                      isViewRowDetails={true}
                      tableExpandedRow={tableExpandedRow}
                    />
                  );
                })}
              </div>
            </div>
          </Banner>
        );
      }
      else if (elements[i].id === 'productEmployeeProfile' || elements[i].id === 'productDependantInfo') {
        finalElements.push(
          <Banner>
            <div className={classes.card}>
              <div className={classes.cardHeader}>
                <div className={classes.title}>{elements[i]?.content?.title}</div>
                {!isReadOnly && <Button className={classes.Button}>Edit</Button>}
              </div>

              <div>
                {elements[i]?.content?.tables?.map((table, index) => {
                  return (
                    <Table
                      className={classes.table}
                      key={table.tableId + index}
                      headers={table.multiConfig.tableHeader}
                      body={table.multiConfig.tableRow}
                    />
                  );
                })}
              </div>
            </div>
          </Banner>
        );
      }
      // else {
      //   <Banner>
      //     <div className={classes.card}>
      //       {content.models.map((model, i) => (
      //         <div key={i}>
      //           <div className={classes.cardHeader}>
      //             <div className={classes.title}>{model.title}</div>
      //             {!isReadOnly && <Button className={classes.Button}>Edit</Button>}
      //           </div>
      //           <div>
      //             <div className={classes.collapses}>
      //               {model.collapses.map((collapse, index) => {
      //                 return <Collapse
      //                   className={classes.collapses}
      //                   key={index}
      //                   title={collapse.title}
      //                   isAccordionImageLeftSide={true}
      //                   downArrow="arrow-down.svg"
      //                   upArrow="sm-arrow-up.svg">
      //                   {/* {content} */}
      //                   {collapse.tables.map((table) => {
      //                     let tableExpandedRow = table.multiConfig.tableExpandedRow.map((expandedRow) => {
      //                       return (
      //                         <div key={expandedRow.id}>
      //                           <h6>{expandedRow.value}</h6>
      //                           <p>firstName:John Barret</p>
      //                           <p>PERCENTAGEOFALLOCATION: 50%</p>
      //                         </div>
      //                       )
      //                     })
      //                     return <Table
      //                       key={table.tableId}
      //                       classNameWrapper={classes.table}
      //                       headers={table.multiConfig.tableHeader}
      //                       body={table.multiConfig.tableRow}
      //                       tableExpandedRow={tableExpandedRow}
      //                       isExpandedRows={true}
      //                     />
      //                   })}
      //                 </Collapse>
      //               })}
      //             </div>
      //           </div>
      //         </div>
      //       ))}
      //     </div>
      //   </Banner>
      // }
      i = i + 1;
    });
    return finalElements;
  };

  return <div>{getElements()}</div>;
};

ProductTable.propTypes = {
  elements: PropTypes.array,
  allFormData: PropTypes.object,
  updateFormData: PropTypes.func,
  tableRowMapper: PropTypes.func,
  tableHeaders: PropTypes.arrayOf(PropTypes.string),
};
ProductTable.defaultProps = {
  elements: {},
  allFormData: {},
  tableHeaders: [],
  setAllFormData: () => { },
  tableRowMapper: () => { },
};

export default ProductTable;
