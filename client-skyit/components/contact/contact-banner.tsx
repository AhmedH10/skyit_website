import React from "react";
import styles from "../contact/Contact.module.scss";
import { Button, Container } from "react-bootstrap";
// import Navigation from "../../components/shared/nav/Navigation";
import Navigation_v2 from "../../components/shared/nav/Navigation_v2";

const ContactBanner = () => {
  return (
    <>
      <div className={styles["contact-banner"]}>
        {/* <Navigation /> */}
        <div style={{ backgroundColor: "black", height: "1px" }}></div> {/* Black color row */}
        
          <Navigation_v2 />
        
        
      </div>
    </>
  );
};

export default ContactBanner;