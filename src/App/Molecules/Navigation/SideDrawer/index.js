import React from 'react';
import './styles.css';
import { Image } from '../../../Atoms';

const SideDrawer = (props) => {
  let classes = 'sideDrawerContainer';
  if (props.open) {
    classes = 'sideDrawerContainer open';
  }
  return (
    <div className={classes}>
      <div className="sidebarHeader d-flex flex-column">
        <div className="d-flex flex-row-reverse col-12 d-lg-none closeIconContainer">
          <Image
            filename="icon_close_new.png"
            className="closeIcon"
            onClick={props.onClose}
          ></Image>
        </div>
        <div className="d-flex row align-items-center justify-content-center userProfileContainer">
          <Image filename="myAvatar.png" className="profilePicture"></Image>
          <div className="col-sm">
            <div className="d-flex flex-column userNameContainer align-items-center">
              <div className="userName">
                <div>John Smith</div>
              </div>

              <div className="d-flex  flex-row">
                <Image
                  filename="icon_settings.png"
                  className="settingsIcon iconContainer "
                  classNameWrapper="imageWrapper"
                ></Image>
                <p className="manageAccount"> Manage Account</p>
                <Image
                  filename="icon_sign_out.png"
                  classNameWrapper="imageWrapper"
                  className="settingsIcon iconContainer"
                ></Image>
                <p
                  className="manageAccount"
                  data-target="#userLogout"
                  data-toggle="modal"
                  onClick={props.onClose}
                >
                  Sign Out
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      {props.children}
      <div className="sidebarFooter d-flex flex-row">
        <Image
          filename="icon_communications_email.png"
          className="messageCenter"
          classNameWrapper="imageWrapper"
        ></Image>
        <p className="message"> Message center</p>
      </div>
    </div>
  );
};

export default SideDrawer;
