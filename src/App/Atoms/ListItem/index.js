import React from 'react';
import './styles.css';
import PropTypes from 'prop-types';
import Image from '../Image';
import Linker from '../Linker';
import Checkbox from '../Checkbox';
import { useState, useEffect } from 'react';

import Button from '../Button';
import { useStore } from 'react-redux';
/*This atom is created to display the information which contains a icon,title and list of items  */
const ListItem = (props) => {
  const {
    key,
    id,
    name,
    children,
    className,
    value,
    image,
    title,
    text,
    hideElement,
    hidden,
    classNameWrapper,
    iconClass,
    headerClass,
    listClass,
    olClass,
    notNumbered,
    description,
    imageIcon,
    iconDescription,
    checkboxName,
    checkboxValue,
    additionalCheck,
    formik,
    onChange,
    modalName,
    urlIcon,
    pdfUrl,
    ...rest
  } = props;
  let listItem = '';
  let notes = [];


  const [listItemFinal, setListItemFinal] = useState([]);
//set state varaible
const [productTitle, setProductTitle] = useState("");
const [productDescription, setProductDescription] = useState("");




  //function to download pdf file
  const handleClick = () => {
    window.open(pdfUrl, '_blank');
  };

  // const [checkboxProp, setCheckboxProp] = useState(false);

  return (
    <div className="row px-4 py-3 " id ={key}>
      <div className="col-12 col-lg-4 col-md-4 listClass">
        <div class="row">
          <div className="">
            <Checkbox
              id={checkboxName}
              name={checkboxName}
              additionalCheck={additionalCheck}    
              // value={checkboxProp}
              // disabled={false}
              // className={className}
              // onChange={(e) => {
              //   handleChange(e);
              // }}
              classNameWrapper="col-md-5 col-12"
            />
          </div>
          <div className="col-8 col-lg-5 col-md-5">
            <Image key={Math.random()} className="" hideDefaultClass="true" filename={image} />
          </div>
        </div>
        <div className="row">
          <div className="col-2 col-lg-3 col-md-4 pt-3 pt-lg-0 pt-md-0">
            {' '}
            <Image key={Math.random()} className="" hideDefaultClass="true" filename={imageIcon} />
          </div>
          <div className="pl-0 ml-0 col-8 col-lg-8 col-md-8 pt-3 pt-lg-0 pt-md-0 col-lg-8 col-md-8">
            {iconDescription}
          </div>
        </div>

        <p></p>
      </div>
      <div className="col-12 col-lg-8 col-md-8 px-3 listClassRight">
        <div className="listTitle">{title}</div>
        <div className="listDescription py-3">{description}</div>
        <div>
          <div className="row flex-row flex-lg-row flex-md-row ">
            <div className="col-2 col-lg-1 col-md-1">
              <Image
                key={Math.random()}
                className=""
                hideDefaultClass="true"
                filename={urlIcon?.[0]}
              />
            </div>
            <div className="col-4 col-lg-3 col-md-3 px-0">
              <Button
                className=" px-0 py-0"
                link={true}
                name="video"
                modalPopUp="true"
                modalName={modalName}
              >
                Watch Video
              </Button>
            </div>
            <div className="col-2 col-lg-1 col-md-1">
              <Image
                key={Math.random()}
                className=""
                hideDefaultClass="true"
                filename={urlIcon?.[1]}
              />
            </div>
            <div className="col-4 px-0 col-lg-4 col-md-4 px-0">
              <Button
                className=" px-0 py-0"
                link={true}
                onClick={() => {
                  handleClick();
                }}
              >
                Download Brochure
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
ListItem.propTypes = {
  id: PropTypes.string,
  name: PropTypes.string,
  label: PropTypes.string,
};
ListItem.defaultProps = {
  className: '',
};
export default ListItem;
