import React from 'react';
import Elementor from '../../Cells/Form/Elementor';

import './styles.css';
import { useDispatch , useSelector} from 'react-redux';
import MultiSectionForm from '../../Cells/Form/InnerFormSelector/MultiSectionForm'

const MultiModal = (props) => {
  const {
    elements = [],
    modalId,
    modalDialog,
    modalHeader,
    modalTitle,
    modalBody,
    modalFooter,
    footerElements = [],
  } = props;


 const { contentData} = props;
  const {  steps } = contentData;

  return (
    <div className="member-container">
      <div className="modal fade p-0" id={modalId}>
        <div className={'modal-dialog modal-xl ' + modalDialog} role="document">
          <div className="modal-content">
            <div className={'modal-header ' + modalHeader}>
              <h4 className="modal-title">{modalTitle}</h4>

              <button type="button" className="close" data-dismiss="modal">
                <img
                  src={require(`../../../Assets/Images/icon_close_new.png`).default}
                  className="closeIcon"
                />
              </button>
            </div>

            <div className={'modal-body scrollbar ' + modalBody}>
           
            <MultiSectionForm
            
            {...props}
          
            steps={steps[props.stepName]}
            > </MultiSectionForm>
         </div>

            <div className={'modal-footer ' + modalFooter}>
            
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MultiModal;
