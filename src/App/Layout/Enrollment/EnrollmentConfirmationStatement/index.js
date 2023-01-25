import React from 'react'
import { useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import { Button } from '../../../Atoms';
import SuccessMessagePage from '../../../Cells/Form/FormSelector/successMessagePage';
import EnrollmentSummary from '../EnrollmentSummary';
import classes from './styles.module.css';

function EnrollmentConfirmationStatement(props) {
    const { currentLanguage } = useSelector((storeState) => storeState.language);
    const content = require(`./Content/${currentLanguage}.json`);
    const navagate = useHistory();
    const shieldCheck = require(`../../../../Assets/Images/Icon Thumbs Up.png`).default;
    const goToHomePage = () => {
        navagate.push('/enrollment/home');
    }
    let confirmationImage = {
        "imgLink": "Icon Thumbs Up.png",
        "imgAlt": "Divisions"
    };

    return (
        <div>
            <div className={classes.header}>{content.title}</div>
            <div className={classes.card}>
                <div className={classes.tableAlignment}>
                    <p>Confirmation number provided bellow will be required for any questions regarding your enrollment.</p>
                </div>
                <div className={classes.tableAlignment}>
                    <div className={classes.successCard}>
                        <div className={classes.shieldCheckImg}>
                            <img
                                src={shieldCheck}
                                className=""
                                alt="shieldCheck"
                            />
                        </div>
                        <div className={classes.messageContainer}>
                            <div><h2>Confirmation</h2></div>
                            <div><h6>Your Confirmation Number is 117613050 | Time of Enrollment: 10/21/2022, 11:56:34 AM, ET | Benefitve Date: 01/01/2023</h6></div>
                        </div>
                    </div>
                </div>
                <div className={classes.tableAlignment}>
                    <Button className={classes.Button}>Print Confirmation</Button>
                </div>
                <div>
                    <EnrollmentSummary isReadOnly={true} />
                </div>
                <div className={classes.actions}>
                    <Button className={classes.Button} onClick={goToHomePage}>Back to Home Page</Button>
                </div>
            </div>
        </div>)
}

export default EnrollmentConfirmationStatement;