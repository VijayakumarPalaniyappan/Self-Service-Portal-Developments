import React, { Suspense, useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import FormGenerator from '../../../Cells/Form/FormGenerator';
import SectionHeader from '../../../Molecules/SectionHeader';
import Button from 'react-bootstrap/Button';
import Collapse from 'react-bootstrap/Collapse';
import { CollapseList } from '../../../Atoms';

const EnrollmentSummary = (props) => {
    const { currentLanguage } = useSelector((storeState) => storeState.language);
    const [open, setOpen] = useState(false);
    const [content, SetContent] = useState({});
    const [layoutData, setLayoutData] = useState({});
    const dataFromRedux = useSelector((storeState) => storeState?.auth?.loggedUserEntity?.data);

    useEffect(() => {
        setLayoutData({ ...dataFromRedux });
    }, [dataFromRedux]);

    useEffect(() => {
        /* use effect to get AddEmployee layout content dependent on language*/
        SetContent(() => require(`./Content/${currentLanguage}.json`));
    }, [currentLanguage]);

    return (
        <div>
            <Suspense fallback={<div>Loading...</div>}>
                <div className="formWrapper">
                    <FormGenerator
                        {...props}
                        layoutData={layoutData}
                        content={content}
                    />
                    <CollapseList />
                </div>
            </Suspense>
            <Button
                onClick={() => setOpen(!open)}
                aria-controls="example-collapse-text"
                aria-expanded={open}
            >
                click
            </Button>
            <Collapse in={open}>
                <div id="example-collapse-text">
                    Anim pariatur cliche reprehenderit, enim eiusmod high life accusamus
                    terry richardson ad squid. Nihil anim keffiyeh helvetica, craft beer
                    labore wes anderson cred nesciunt sapiente ea proident.
                </div>
            </Collapse>
        </div>
    );
}

export default EnrollmentSummary;