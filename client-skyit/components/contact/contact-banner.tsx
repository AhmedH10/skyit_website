import React from "react";
import styles from "../contact/Contact.module.scss";
import { Button, Container } from "react-bootstrap";
// import Navigation from "../../components/shared/nav/Navigation";
import Navigation_v2 from "../../components/shared/nav/Navigation_v2";

const ContactBanner = () => {
  return (
    <>
      <Container className={styles["contact-banner"]}>
        {/* <Navigation /> */}
        <Navigation_v2 />
        
      </Container>
    </>
  );
};

export default ContactBanner;
