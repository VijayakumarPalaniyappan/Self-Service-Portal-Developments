import { find } from 'lodash';
import React from 'react'
import { useSelector } from 'react-redux'
import { Banner, Table, Button } from '../../../../Atoms';
import TableWrapper from '../../../../Molecules/TableWrapper';
import classes from './styles.module.css';

const DependentInformation = (props) => {
    const { currentLanguage } = useSelector((storeState) => storeState.language);
    const content = require(`./Content/${currentLanguage}.json`);
    const { isReadOnly = false } = props;
    const columns = ['dependName', 'dependRelation', 'dependGender', 'dependDOB'];
    const mobileColumns = ['dependName', 'dependRelation'];
    const mobilePanel = ['dependGender', 'dependDOB'];
    const layoutData = {
        DependentInformationTable: [{
            'dependName': 'Ann Barret',
            'dependRelation': 'Spouse',
            'dependGender': 'Male',
            'dependDOB': '08/20/1976'
        },
        {
            'dependName': 'John Barret',
            'dependRelation': 'Spouse',
            'dependGender': 'Male',
            'dependDOB': '08/20/1978'
        }
        ]
    };
    const contentData = {
        forms: {
            "DependentInformation": {
                "displayName": "Dependent Information",
                "viewConentOnly": "true",
                "skipAndGo": false
            },
        }
    };

    const tableRowMapper = (data, rows = [], columns = []) => {
        const definedColumns = columns.length > 0 ? true : false;
        const tableRowsData = rows.length > 0 ? rows : [];
        const filteredRows = [];
        if (definedColumns) {
            tableRowsData.forEach(rowData => {
                if (!!find(columns, { "id": rowData.id })) filteredRows.push(rowData);
            });
        }
        /* function to form table using properties from form josn*/
        let editedtableRow = [];
        const rowsData = definedColumns ? filteredRows : tableRowsData;
        rowsData && rowsData.forEach((item) => {
            if (item.valueType === 'expression') {
                let { optionsname = '', className = '', valueType = '', format = '' } = item.config || {};
                let displayValue = eval(item.value);
                className = item.className;
                editedtableRow.push({
                    className: className,
                    value: displayValue,
                    valueType: valueType,
                    format: format,
                });
            }
        });

        return editedtableRow;
    }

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
                            {content.tables.map((table, index) => {
                                return <TableWrapper
                                    key={table.tableId + index}
                                    elements={[]}
                                    element={{
                                        className: "col-md-12 d-none d-md-block d-lg-block d-xl-block",
                                        mobileClassName: "col-md-12 d-sm-block d-xs-block d-md-none d-lg-none d-xl-none px-0"
                                    }}
                                    tableRowMapper={tableRowMapper}
                                    columns={columns}
                                    mobileColumns={mobileColumns}
                                    mobilePanel={mobilePanel}
                                    multiConfig={table.multiConfig}
                                    tableData={'DependentInformationTable'}
                                    layoutData={layoutData}
                                    formName={'DependentInformation'}
                                    content={contentData}
                                    hasActions={false}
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