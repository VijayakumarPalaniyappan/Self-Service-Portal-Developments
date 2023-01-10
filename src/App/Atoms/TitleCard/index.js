import React from 'react';
import PropTypes from 'prop-types';
import './styles.css';
import Elementor from '../../Cells/Form/Elementor';

const TitleCard = (props) => {
  const { cardMembers, element, result} = props;

  // const headerBottom = {
  //   "padding-bottom": "8px",
  //   "border-bottom": "1px solid #e5e5e5"
  // }

  return (
    <div className= {(element.config && element.config.className) ? element.config.className : 'row md-4'}>
      <div className={(element.config && element.config.additionalClassName) ? element.config.additionalClassName : 'col-sm-12 pl-0'} >
        <div className= {(element.config && element.config.subClassName) ? element.config.subClassName : 'd-flex justify-content-start'}>
          { cardMembers && cardMembers.length > 0 && cardMembers.map((currentElement , index) => {
         return    currentElement.cardElements && currentElement.cardElements.length > 0 && currentElement.cardElements.map((currentElement , index) => {
            // element.value = (result.viewHeader && result.viewHeader.disbursementStatus) || '';
            //element.className = 'status-style ml-2 px-1';
            currentElement.labelClassName="date-card-element-label"
            currentElement.contentClassName="date-card-element-content"
            return ( 
              <div  key={`Title ${index} `} className={currentElement.placement}>
                <Elementor
                  {...props}
                  key={index}
                  element={currentElement}                 
                  image={currentElement.image}
                  value={
                    (result && result[element.name] && result[element.name][currentElement.name]) ||
                    ''
                  }
                />
              </div>
            );
          })}
        )}
        </div>
      </div>
      <div className="col-sm-6 col-lg-6 align-self-center text-sm-right ">
        <div className="align-items-center"></div>
      </div>
    </div>
  );
};
TitleCard.propTypes = {
  id: PropTypes.string,
  name: PropTypes.string,
  value: PropTypes.string,
};
TitleCard.defaultProps = {
  className: '',
  value: '',
};

export default TitleCard;
