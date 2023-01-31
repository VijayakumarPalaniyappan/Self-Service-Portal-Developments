import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import BeneficiaryInfo from './BeneficiaryInfo';
import DependentInformation from './DependentInfomation';
import EmployeeProfile from './EmployeeProfile';
import CriticalIllness from './CriticalIllness';
import AccidentInsurance from './AccidentInsurance';
import classes from './styles.module.css';
import { Button } from '../../../Atoms';
import { useHistory } from 'react-router-dom';
import TotalCost from './TotalCost';


const EnrollmentSummary = (props) => {
    const { isReadOnly = false } = props;
    const { currentLanguage } = useSelector((storeState) => storeState.language);
    const content = require(`./Content/${currentLanguage}.json`);
    const navagate = useHistory();

    const confirmButton = () => {
        navagate.push('/enrollment/enrollmentContConfirmationStatement')
    }
    return (
        <div>
            {!isReadOnly && <div className={classes.header}>{content.title}</div>}
            <div className={classes.card}>
                <div className={classes.tableAlignment}>
                    <AccidentInsurance isReadOnly={isReadOnly} />
                    <CriticalIllness isReadOnly={isReadOnly} />
                    <TotalCost />
                </div>
                <div className={classes.tableAlignment}>
                    <EmployeeProfile isReadOnly={isReadOnly} />
                </div>
                <div className={classes.tableAlignment}>
                    <DependentInformation isReadOnly={isReadOnly} />
                </div>
                <div className={classes.tableAlignment}>
                    <BeneficiaryInfo isReadOnly={isReadOnly} />
                </div>
                <div className={classes.tableAlignment}>
                    <p>Actual deduction amount may vary due to multiple reason.
                        Please contact your HR for additional details</p>
                </div>
                {!isReadOnly && <div className={`${classes.actions}`}>
                    <Button className={classes.Button}>Back</Button>
                    <Button className={classes.ConfirmButton} onClick={confirmButton}>Confirm Enrollment</Button>
                </div>}
            </div>
        </div>
    );
}

export default EnrollmentSummary;