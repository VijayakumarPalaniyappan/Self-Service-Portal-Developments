import React from 'react'
import { useSelector } from 'react-redux'
import { Banner, Table, Button } from '../../../../Atoms';
import classes from './styles.module.css';

const DependentInformation = (props) => {
    const { currentLanguage } = useSelector((storeState) => storeState.language);
    const content = require(`./Content/${currentLanguage}.json`);
    const { isReadOnly = false } = props;

    return (
        <div>
            <>
                <Banner>
                    <div className={classes.card}>
                        <div className={classes.cardHeader}>
                            <div className={classes.title}>{content.title}</div>
                            {!isReadOnly && <Button className={classes.Button}>Edit</Button>}
                        </div>
                        <div>
                            {content.tables.map((table) => {
                                let tableExpandedRow = table.multiConfig.tableExpandedRow.map((expandedRow) => {
                                    return (
                                        <div key={expandedRow.id}>
                                            <h6>{expandedRow.value}</h6>
                                            <p>firstName:John Barret</p>
                                            <p>PERCENTAGEOFALLOCATION: 50%</p>
                                        </div>
                                    )
                                })
                                return < Table
                                    className={classes.table}
                                    key={table.tableId}
                                    headers={table.multiConfig.tableHeader}
                                    body={table.multiConfig.tableRow}
                                    tableExpandedRow={tableExpandedRow}
                                />
                            })}
                        </div>
                    </div>
                </Banner>
            </>
        </div>
    );
}

export default DependentInformation;