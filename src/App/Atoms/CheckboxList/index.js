import React, { useState, useEffect } from 'react';
//import PropTypes from 'prop-types';
import './styles.css';
import { useSelector } from 'react-redux';

const CheckboxList = (props) => {
  //const { id, name, label, checked, value, onChange, className, classNameWrapper } = props;
  const { classNameWrapper, formik, element } = props;
  const { onNextResponseList } = useSelector((storeState) => storeState.entities.response);

  let [lists, setLists] = useState(
    (formik.values &&
      formik.values[props.formName] &&
      formik.values[props.formName][element.name]) || [
      { id: 1, value: 'Group Disability1 MP - GD_MP#0', isChecked: false },
      { id: 2, value: 'Group Disability2 MP - GD_MP#0', isChecked: false },
      { id: 3, value: 'Group Disability3 MP - GD_MP#0', isChecked: false },
      { id: 4, value: 'Group Disability4 MP - GD_MP#0', isChecked: false },
    ]
  );

  useEffect(() => {
    if (
      onNextResponseList.length > 0 &&
      onNextResponseList.responseData &&
      onNextResponseList.responseData.productList
    ) {
      setLists(onNextResponseList.responseData.productList);
    }
  }, [onNextResponseList, props.formik]);

  const [counter, setCounter] = useState(0);

  let handleCheckChieldElement = (event) => {
    let currentLists = [...lists];
    let newCurrentList = [];
    currentLists.forEach((list) => {
      if (list.value === event.target.value) {
        newCurrentList = [...newCurrentList, list.value];
        list.isChecked = event.target.checked;
      } 
    });
    setLists(currentLists);
    setCounter(counter + 1);
    let formikValues = formik.values[props.formName];
    let newCheckBoxList = { [element.name]: currentLists };
    formik.setValues({
      ...formik.values,
      [props.formName]: { ...formikValues, ...newCheckBoxList },
    });
  };
  
  const CheckBox = (props) => {
    let { item } = props || {};
    return (
      <li className="checkbox-group">
        <input
          key={item.id}
          onClick={handleCheckChieldElement}
          type="checkbox"
          checked={item.isChecked}
          value={item.value}
        />{' '}
        {item.value}
      </li>
    );
  };

  return (
    <div className={'checkboxContainer ' + classNameWrapper}>
      <ul className="p-0">
        {lists.map((item) => {
          return <CheckBox item={item} />;
        })}
      </ul>
    </div>
  );
};
CheckboxList.propTypes = {
  //id: PropTypes.string,
  //name: PropTypes.string,
  //label: PropTypes.string,
  //value: PropTypes.bool,
  //onChange: PropTypes.func,
  //className: PropTypes.string,
};
CheckboxList.defaultProps = {
  className: '',
  classNameWrapper: '',
};

export default CheckboxList;
