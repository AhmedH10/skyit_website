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
