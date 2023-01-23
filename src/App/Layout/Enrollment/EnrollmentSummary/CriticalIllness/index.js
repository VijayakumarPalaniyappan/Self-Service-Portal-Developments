import { useSelector } from 'react-redux';
import { Banner, Table, Button } from '../../../../Atoms';
import classes from './styles.module.css';

const CriticalIllness = (props) => {
    const { currentLanguage } = useSelector((storeState) => storeState.language);
    const content = require(`./Content/${currentLanguage}.json`);

    return (
        <div>
            <>
                <Banner>
                    <div className={classes.card}>
                        <div className={classes.cardHeader}>
                            <div className={classes.title}>{content.title}</div>
                            <Button className="px-2 py-1 panel-button offset-md-8">Edit</Button>
                        </div>
                        <div>
                            {content.tables.map((table, index) => {
                                return <Table
                                    className={classes.table}
                                    key={table.tableId + index}
                                    headers={table.multiConfig.tableHeader}
                                    body={table.multiConfig.tableRow}
                                />
                            })}
                        </div>
                    </div>
                </Banner>
            </>
        </div>
    );
}

export default CriticalIllness