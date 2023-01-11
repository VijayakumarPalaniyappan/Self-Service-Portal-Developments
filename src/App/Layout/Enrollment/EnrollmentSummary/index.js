import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { Banner, Table } from '../../../Atoms';
import Collapse from '../../../Atoms/Collapse';
import classes from './styles.module.css';

function EnrollmentSummary() {
    const { currentLanguage } = useSelector((storeState) => storeState.language);
    const content = require(`./Content/${currentLanguage}.json`);

    return (
        <>
            <Banner>
                <div className={classes.header}>{content.title}</div>
                <div className={classes.card}>
                    <div>
                        {content.models.map((model, i) => (
                            <div key={i}>
                                <div className={classes.title}>
                                    {model.title}
                                </div>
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
                                                    classNameWrapper={classes.collapses}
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
                        ))}
                    </div>
                </div>
            </Banner>
        </>
    )
}

export default EnrollmentSummary