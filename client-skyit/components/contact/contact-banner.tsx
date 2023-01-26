import { Button, Col, Container, Form, Row } from "react-bootstrap";
import Contact from "../../pages/contact-us";
import styles from "../contact/Contact.module.scss";
import background from "/assets/contact-banner.jpg";
import React from "react";

const ContactBanner = () => {
  return (
    <>
      <Container className={styles["contact-banner"]}>
        <div className={styles["contact-banner-content"]}>
          <h1>It All Starts Here!</h1>
          <p>
            Here at the Global Business Consult Services Group, we offer ....
            <br></br>Lorem ipsum dolor sit amet, consectetur adipscing elit.
            Aenean nulla<br></br>donec in mauris maecenas at. Faucibus mattis
            orci, senectus dictum.
          </p>
          <Button></Button>
        </div>
      </Container>
    </>
  );
};

export default ContactBanner;
