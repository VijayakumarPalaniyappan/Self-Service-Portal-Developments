import React from 'react';
import PropTypes from 'prop-types';
import Elementor from '../../Cells/Form/Elementor';
import './styles.css';

const StatementCard = (props) => {
  const { result, element } = props;
  let { cardMembers = [] } = props;
  if (!cardMembers.length > 0) {
    cardMembers = element.cardMembers;
  }
  return (
    <div className="">
      <div className="">
        <div className="">
          <div className="row p-3">
            {cardMembers &&
              cardMembers.length > 0 &&
              cardMembers.map((currentElement1, parentIndex) => {
                return (
                  (currentElement1.cardElements &&
                    currentElement1.cardElements.length > 0 &&
                    currentElement1.cardElements.map((currentelement, index) => {
                      return (
                        <div key={`statement-card ${index}`} className={currentelement.placement}>
                          <Elementor
                            key={currentelement.name}
                            element={currentelement}
                            constantsList={{}}
                            image={currentelement.image}
                            mulitpleIndex={props.mulitpleIndex}
                            value={
                              result && result[element.name]
                                ? result[element.name][currentelement.name]
                                : ''
                            }
                            contentClassName="disbursement-card-element-content"
                          />
                        </div>
                      );
                    })) || (
                    <div
                      key={`statement-card ${parentIndex}`}
                      className={currentElement1.placement}
                    >
                      <Elementor
                        mulitpleIndex={props.mulitpleIndex}
                        formName={props.formName}
                        formik={props.formik}
                        result={props.result}
                        parentForm={element.name}
                        key={currentElement1.name}
                        element={currentElement1}
                        constantsList={{}}
                        image={currentElement1.image}
                        newLable={
                          (result[element.name] && result[element.name][props.mulitpleIndex]) || {}
                        }
                        value={
                          (result[element.name] &&
                            result[element.name][props.mulitpleIndex] &&
                            result[element.name][props.mulitpleIndex][currentElement1.name]) ||
                          (result[element.name] && result[element.name][currentElement1.name]) ||
                          (result && result[element.name]) ||
                          ''
                        }
                        contentClassName="disbursement-card-element-content"
                        tableParentAction={props.tableParentAction}
                        radioButtonParentAction={props.radioButtonParentAction}
                        additionalFormikValue={props.additionalFormikValue}
                        setAdditionalFormikValue={props.setAdditionalFormikValue}
                        parentButtonAction={props.parentButtonAction}
                        formSuccessAction={props.formSuccessAction}
                        finalSubmitValue={props.finalSubmitValue}
                      />
                    </div>
                  )
                );
              })}
          </div>
        </div>
      </div>
    </div>
  );
};
StatementCard.propTypes = {
  id: PropTypes.string,
  name: PropTypes.string,
  label: PropTypes.string,
};
StatementCard.defaultProps = {
  className: '',
};

export default StatementCard;
