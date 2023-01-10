import React from 'react';
import PropTypes from 'prop-types';
//import './styles.css';
 import { Styles } from './styles';
import Elementor from '../../Cells/Form/Elementor';

const BoxCard = (props) => {
  const { cardMembers = [], result, element } = props;

  return (
    <>
    <Styles />  
      {/*   <div className="row mb-4">
        <div className="col-sm-12">
          <div className="invoices-card-border">
            <div className="row p-3">
              {cardElements.map((currentelement) => {
                return (
                  <div className={currentelement.placement}>
                    <Elementor
                      {...props}
                      key={currentelement.name}
                      element={currentelement}
                      labelClassName="date-card-element-label"
                      contentClassName="date-card-element-content"
                      image={currentelement.image}
                      value={
                        (result[element.name] && result[element.name][currentelement.name]) || ''
                      }
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div className="col-sm-6 col-lg-6 align-self-center text-sm-right ">
          <div className="align-items-center"></div>
        </div>
      </div>
 */}
      <div className="row mb-4">
        { cardMembers && cardMembers.length > 0 && cardMembers.map((data ,index) => {
          return (
            <div className={data.cardConfig.className} key={`boxHead ${index} `}>
            <div key={`box ${index} `} >
              <div  className={data.cardConfig.styleClassName } style = {data.cardConfig.style} >
                <div className="row p-3 px-md-3">
                  {data.cardElements && data.cardElements.length > 0 &&
                    data.cardElements.map((currentElement ,index) => {
                      currentElement.labelClassName="date-card-element-label"
                      currentElement.contentClassName="date-card-element-content"
                      return (
                        <div key={`${currentElement.name} ${index} `}  className={currentElement.placement}>
                          <Elementor
                            {...props}
                            key={currentElement.name}
                            element={currentElement}
                            constantsList={{}}
                            image={currentElement.image}
                            
                            value={
                              (result &&
                                result[element.name] &&
                                result[element.name][currentElement.name]) || (result && currentElement.responseFrom &&  result[currentElement.responseFrom] &&
                                  result[currentElement.responseFrom][element.name] &&
                                  result[currentElement.responseFrom][element.name][currentElement.name])   ||
                              ''
                            }
                          />
                        </div>
                      );
                    })}
                </div>
              </div>
            </div>
            </div>
          );
        })}
      </div>
    </>
  );
};
BoxCard.propTypes = {
  id: PropTypes.string,
  name: PropTypes.string,
  value: PropTypes.string,
};
BoxCard.defaultProps = {
  className: '',
  value: '',
};

export default BoxCard;
