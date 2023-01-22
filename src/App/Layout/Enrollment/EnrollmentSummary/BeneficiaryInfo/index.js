import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { Banner, Table, Button } from '../../../../Atoms';
import Collapse from '../../../../Atoms/Collapse';
import classes from './styles.module.css';

const BeneficiaryInfo = (props) => {
    const { currentLanguage } = useSelector((storeState) => storeState.language);
    const content = require(`./Content/${currentLanguage}.json`);

    return (
        <div>
            <>
                <Banner>
                    <div className={classes.card}>
                        <div>
                            {content.models.map((model, i) => (
                                <div key={i}>
                                    <div>
                                        <div className={classes.title}>
                                            {model.title}
                                            <Button className="px-2 py-1 editSummary offset-md-8">Edit</Button>
                                        </div>
                                    </div>
                                    <div>
                                        <div className={classes.collapses}>
                                            {model.collapses.map((collapse, index) => {
                                                return <Collapse
                                                    className={classes.collapses}
                                                    key={index}
                                                    title={collapse.title}
                                                    isAccordionImageLeftSide={true}
                                                    downArrow="arrow-down.svg"
                                                    upArrow="sm-arrow-up.svg">
                                                    {/* {content} */}
                                                    {collapse.tables.map((table) => {
                                                        let tableExpandedRow = table.multiConfig.tableExpandedRow.map((expandedRow) => {
                                                            return (
                                                                <div key={expandedRow.id}>
                                                                    <h6>{expandedRow.value}</h6>
                                                                    <p>firstName:John Barret</p>
                                                                    <p>PERCENTAGEOFALLOCATION: 50%</p>
                                                                </div>
                                                            )
                                                        })
                                                        return <Table
                                                            key={table.tableId}
                                                            classNameWrapper={classes.table}
                                                            headers={table.multiConfig.tableHeader}
                                                            body={table.multiConfig.tableRow}
                                                            tableExpandedRow={tableExpandedRow}
                                                            isExpandedRows={true}
                                                        />
                                                    })}
                                                </Collapse>
                                            })}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </Banner>
            </>
        </div>
    );
}

export default BeneficiaryInfo;