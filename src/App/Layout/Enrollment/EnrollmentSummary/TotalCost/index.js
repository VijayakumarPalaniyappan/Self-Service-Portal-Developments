import { useState } from 'react';
import classes from './styles.module.css';

const TotalCost = (props) => {

    const [isAnnual, setIsAnnual] = useState(false);

    const toggle = (event) => {
        if (event.target.innerText === 'Annual') {
            setIsAnnual(true);
        } else {
            setIsAnnual(false);
        }
    }

    return (
        <div className={classes.card}>
            <div className={classes.content}>
                <div>
                    <h1 className={classes.totalCost}>Total Cost: <strong className={classes.amount}> ${isAnnual ? '767.04' : '63.92'}</strong></h1>
                    <div className={`btn-group ${classes.ButtonGroup}`} role="group">
                        <button className={`btn ${!isAnnual ? classes.ButtonActive : classes.Button}`} onClick={toggle}>Per Pay Period</button>
                        <button className={`btn ${isAnnual ? classes.ButtonActive : classes.Button}`} onClick={toggle}>Annual</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default TotalCost;