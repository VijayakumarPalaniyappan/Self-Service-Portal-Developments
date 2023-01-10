import React, { useEffect, useState } from 'react';
import PropTypes from 'prop-types';
import './styles.css';
import Elementor from '../../Cells/Form/Elementor';

const ElementsCard = (props) => {
  const { cardMembers,  element, id } = props;
  let [result, setResult] = useState(props.result); 
  useEffect(() => {
    setResult(props.result);
  }, [props.result]);
  return (
    <>
      <div className="row mb-4">
        {cardMembers 
        && cardMembers.length > 0 && cardMembers.map((data, cardIndex) => {
          return (
            <div className={data.cardConfig.className} key={id + cardIndex}>
              <div className={ data.cardConfig.cardClassName ? 'disbursement-card-border ' + data.cardConfig.cardClassName : ""}>
                <div className= { `${data.cardConfig.alignment || "row p-3" }`} >
                  { data.cardElements && data.cardElements.length > 0 &&
                    data.cardElements.map((currentelement, index) => {
                      return (
                        <div className={currentelement.placement} key={id + index}>
                          <Elementor
                            {...props}
                            key={currentelement.name}
                            element={currentelement}
                            constantsList={{}}
                            image={currentelement.image}
                            value={ result && 
                              (result[element.name] &&
                                result[element.name][props.mulitpleIndex] &&
                                result[element.name][props.mulitpleIndex][
                                  currentelement.name
                                ])  ||( result &&
                                result[element.title] &&
                                result[element.title][currentelement.name]) || 
                                (result && currentelement.responseFrom &&  result[currentelement.responseFrom] &&
                                  result[currentelement.responseFrom][element.name] &&
                                  result[currentelement.responseFrom][element.name][currentelement.name]) ||

                              ''
                            }
                          />
                        </div>
                      );
                    })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};
ElementsCard.propTypes = {
  id: PropTypes.string
};
ElementsCard.defaultProps = {
  id: ''
};

export default ElementsCard;
