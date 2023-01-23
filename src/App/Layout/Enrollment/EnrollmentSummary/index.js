import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import classes from './styles.module.css';
import BeneficiaryInfo from './BeneficiaryInfo';
import DependentInformation from './DependentInfomation';
import EmployeeProfile from './EmployeeProfile';
import CriticalIllness from './CriticalIllness';
import AccidentInsurance from './AccidentInsurance';


const EnrollmentSummary = (props) => {
    const { currentLanguage } = useSelector((storeState) => storeState.language);
    const content = require(`./Content/${currentLanguage}.json`);

    return (
        <div>
            <>
                <div className={classes.header}>{content.title}</div>
                <div className={classes.card}>
                <div className={classes.tableAlignment}>
                        <AccidentInsurance />
                    </div>
                    <div className={classes.tableAlignment}>
                        <CriticalIllness />
                    </div>
                    <div className={classes.tableAlignment}>
                        <EmployeeProfile />
                    </div>
                    <div className={classes.tableAlignment}>
                        <DependentInformation />
                    </div>
                    <div className={classes.tableAlignment}>
                        <BeneficiaryInfo />
                    </div>
                </div>
            </>
        </div>
    );
}

export default EnrollmentSummary;