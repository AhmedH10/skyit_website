import { Button, Container, Form } from "react-bootstrap";
import Contact from "../../pages/contact-us";
import styles from "../contact/Contact.module.scss";
import { FaYoutube, FaInstagram, FaLinkedin } from "react-icons/fa";
import React from "react";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";

import Footer from "../shared/footer/Footer";

const ContactForm = () => {
  return (
    <>
      <div
        style={{
          backgroundColor: "#dadada",
        }}
      >
        <Container className={styles["contact-container"]}>
          <h2>Get in touch with us!</h2>
          <Row>
            <Col lg="9">
              <Form>
                <Col md={11}>
                  <Form.Group className="mb-3">
                    <Form.Label>Your Name</Form.Label>
                    <Form.Control
                      name="name"
                      type="text"
                      placeholder="Enter Name"
                    />
                  </Form.Group>
                </Col>
                <Col md={11}>
                  <Form.Group className="mb-3">
                    <Form.Label>Your email address</Form.Label>
                    <Form.Control
                      name="mail"
                      type="email"
                      placeholder="Enter e-mail address"
                    />
                  </Form.Group>
                </Col>
                <Col md={11}>
                  <Form.Group className="mb-3">
                    <Form.Label>Subject</Form.Label>
                    <Form.Control
                      name="subject"
                      type="text"
                      placeholder="Enter subject heading"
                    />
                  </Form.Group>
                </Col>
                <Col md={11}>
                  <Form.Group className="mb-3">
                    <Form.Label>Your Message</Form.Label>
                    <Form.Control
                      name="message"
                      as="textarea"
                      rows={12}
                      placeholder="Enter message"
                    />
                  </Form.Group>
                </Col>
                <Button
                  variant=""
                  type="submit"
                  style={{
                    backgroundImage: `url("/assets/SkyIT_Button_Submit.png")`,
                    backgroundRepeat: "no-repeat",
                    backgroundSize: "contain",
                  }}
                ></Button>
              </Form>
            </Col>
            <Col className={styles["contact-info"]}>
              {/* <div className={styles["contact-testing2"]}> */}
              <Row>
                <h3>Address:</h3>
                <p>
                  330 - 5th Ave SW, 18 Floor<br></br>Calgary, AB T2P 0L4
                </p>
              </Row>
              <Row>
                <h3>Business Hours:</h3>
                <p>
                  Monday - Friday<br></br>8:30AM-5:30PM MST
                </p>
              </Row>
              <Row>
                <h3>Email:</h3>
                <p>admin@gbcsgroup.com</p>
              </Row>
              <Row>
                <h3>Phone:</h3>
                <p>000-000-0000</p>
              </Row>
              <Row>
                <h3>Find us on:</h3>
                <div className={styles["contact-socials"]}>
                  <a
                    href="https://www.instagram.com/gbcsgroupcanada/?hl=en"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaInstagram />
                  </a>
                  <a
                    href="https://www.youtube.com/channel/UCzk6sM6GQzxwMrdHoDCTFDQ/featured"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaYoutube />
                  </a>
                  <a
                    href="https://ca.linkedin.com/company/gbcs-group-ltd."
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FaLinkedin />
                  </a>
                </div>
              </Row>
            </Col>
          </Row>
        </Container>
        <Footer />
      </div>
    </>
  );
};

export default ContactForm;
