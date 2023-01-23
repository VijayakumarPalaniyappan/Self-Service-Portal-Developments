import React from 'react';
import PropTypes from 'prop-types';
import Elementor from '../../Utils/Elementer';
import { Image } from '../../Atoms';

export const StepFormBuilder = (props) => {
  const { formName, content, updateFormData, elements } = props;
  const { title, titleImage } = content.forms[formName];
  const handleChange = (event) => {
    updateFormData(formName, event.currentTarget.name, event.currentTarget.value);
  };

  return (
    <div className={formName}>
      <div className="d-flex align-items-start">
        <Image filename={titleImage} />
        <h2 className="display-4 m-0 ml-2">{title}</h2>
      </div>
      <form>
        {elements &&
          elements !==  [] &&
          elements.map((elementRow) => {
            return (
              <div className="form-row py-3" key={elements.indexOf(elementRow)}>
                {elementRow.map((element) => (
                  <div
                    key={element.name}
                    className=""
                  >
                    <Elementor
           
                      key={element.name}
                      element={element}
                      handleChange={handleChange}
                      {...props}
                    />
                  </div>
                ))}
              </div>
            );
          })}
      </form>
    </div>
  );
};
StepFormBuilder.propTypes = {
  formName: PropTypes.string,
  content: PropTypes.object,
  updateFormData: PropTypes.func,
  elements: PropTypes.array,
};
