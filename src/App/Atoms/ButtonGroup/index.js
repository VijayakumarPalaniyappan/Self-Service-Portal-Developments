import React,{useState} from 'react';
import PropTypes from 'prop-types';
import Button from '../Button';
// import './styles.css';
import { Styles } from './styles'

const ButtonGroup = (props) => {
  const {
    buttons
  } = props;
  let defaultValue = props.buttons ? props.buttons.length-1 : 0;
  const [activeId, setActiveId] = useState(defaultValue.toString());

  const setActivateButton = (id) => {
    setActiveId(id);
  };

  const getButtons = (buttons, button) => {
    let buttonList =  buttons && Array.isArray(buttons) ? buttons : [{name:"",text:""}];
    
    return buttonList.map((val, i, index) => (
      <>
        <Styles />
        <Button
          id={i.toString()}
          key={index}
          name={val.name}
          buttonGroup={true}
          className={
            activeId === i.toString()
              ? 'btn-outline-primary primaryGroupOutline '
              : 'btn-primary primaryBackground '
          }
          content={val.content}
          setActivateButton={setActivateButton}
          {...props}
          Button
        />
      </>
    ));
    };

  return (
    <div>
        {getButtons(buttons)}
    </div>
  );
};

ButtonGroup.propTypes = {
  buttons: PropTypes.array,
};

ButtonGroup.defaultProps = {

};

export default ButtonGroup;
