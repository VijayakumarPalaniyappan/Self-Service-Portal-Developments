import React, { useState, useEffect } from 'react';
import './styles.css';
import Elementor from '../../Cells/Form/Elementor/index';

const Dropdown = (props) => {
  const { formName, formik = {}, element={}} = props;
  let [isOpen, setIsOpen] = useState(false);
  let [labelItem, setLabelItem] = useState(
    (formik.values &&
      formik.values[props.formName] &&
      formik.values[props.formName][element.name]) ||
      (props.selectOptions && props.selectOptions.length > 0 && props.selectOptions[0].value) ||
      ''
  );

  let [options, setOptions] = useState(props.selectOptions || []);
  let showDropdown = () => {
    setIsOpen(!isOpen);
  };



  useEffect(() => {
    setOptions(props.selectOptions);
    setLabelItem(
      (formik.values &&
        formik.values[props.formName] &&
        formik.values[props.formName][element.name]) ||
      ( props.selectOptions && props.selectOptions.length > 0 ? props.selectOptions[0].value : '')
    );
  }, [props.selectOptions ,formik]);

  let chooseItem = (item, name) => {
    const { value } = item;
    if (labelItem !== value) {
      setLabelItem(value);
      props.setContractInformation(value);
      let formikValues = { [name]: value };
      if (formik && formik.setValues) {
        formik.setValues({
          ...formik.values,
          [formName]: { ...formikValues },
        });
      }
    }
    setIsOpen(!isOpen);
  };

  let { subElement = {}, name } = props.element || {};
  subElement.labelClassName="date-card-element-label";

  const selectedContent = options && options.find((element) => element.value === labelItem) || {};

  return (
    <div className={` select-dropdown ${isOpen ? 'open' : ''} ${
      props.element.config && props.element.config.parentClass
        ? props.element.config.parentClass
        : `ml-3 `
    } `}>
      <div
        className={`select-dropdown-toggle ${
          props.element.config && props.element.config.className
            ? props.element.config.className
            : `py-4`
        }`}
        type="button"
        onClick={showDropdown}
      >
        <div>
          <div className="row">
            <div
              className={` ${
                props.element.config && props.element.config.placementClass
                  ? props.element.config.placementClass
                  : ` col-md-12 select-label-content`
              }`}
            >
              <span>
                {' '}
                {selectedContent.label} {`    `}
              </span>

              {subElement.name && (
                <span>
                  <Elementor
                    {...props}
                    key={subElement.name}
                    element={subElement}
                    constantsList={{}}
                    image={subElement.image}
                    contentClassName=""
                    value={selectedContent.status}
                  />

                  <span className="select-caret ml-2"></span>
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
      <ul className="select-dropdown-menu ">
        {options &&
          options.length > 0 &&
          options.map((item, index) => {
            let { value, label, status } = item;

            return (
              <li className="py-2" key={index} value={value} onClick={() => chooseItem(item, name)}>
                <div className="">
                  <div
                    className={`col-lg-12  plain-background ${
                      props.element.config && props.element.config.listClassName
                        ? props.element.config.listClassName
                        : ``
                    }`}
                  >
                    <a className="mr-2">
                      {label} {`    `}
                    </a>
                    {subElement.name && (
                      <Elementor
                        {...props}
                        key={subElement.name}
                        element={subElement}
                        constantsList={{}}
                        image={subElement.image}
                        contentClassName=""
                        value={status}
                      />
                    )}
                  </div>
                </div>
              </li>
            );
          })}
      </ul>
    </div>
  );
};

const SelectList = (props) => {
  return (
    <div>
      <Dropdown {...props} />
    </div>
  );
};

export default SelectList;
