import React, { memo } from 'react';
import Modal from '../Modal';

const ModalContainer = memo((props) => {
  const {
    modals = [],
		content, 
		formik = {},
		formName,
		onCloseModal = () => {},
  } = props;

	return (
    <div>
    {modals.length > 0 && modals.map((modal) => {
      const modalElements = modal.modalElements.flat();
			return (
				<Modal
					key={`modal-${modal.modalName}`}
					content={content}
					formik={formik}
					formName={formName}
					onClose={onCloseModal}
					modelData={{
						elements: modalElements,
						modalId: modal.modalName,
						modalTitle: modal.title,
						modalDisclaimer: modal.disclaimer,
						modalDescription: modal.description,
						modalDisplayDependentElement: modal.modalDisplayDependentElement,
						modalDialog: 'modalDialog',
					}}
				/>
			);
    })}
  </div>
  );
});

export default ModalContainer;