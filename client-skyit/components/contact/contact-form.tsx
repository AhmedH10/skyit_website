import React from "react";
import styles from "../contact/Contact.module.scss";
import { Button, Form, FloatingLabel, Container } from "react-bootstrap";
import { FaYoutube, FaInstagram, FaLinkedin } from "react-icons/fa";
import Footer from "../shared/footer/Footer";
import Image from "next/image";
import SubmitButton from "../../public/assets/Submit-Button.svg";
//import { Container } from "react-bootstrap/lib/Tab";
//import { Container } from "react-bootstrap/lib/Tab";

const ContactForm = () => {
  return (
    <>
      <div className={styles["stars-background"]}>
        <h2 className="text-center">WE'D LOVE TO HEAR FROM YOU</h2>
        <div className={styles["contact-grid"]}>
          <div

          //className={styles["contact-form"]}
          >
            <Container>
              <Form
                action="mailto:admin@skyit.services?subject=Contact Us"
                method="post"
                encType="text/plain"
                style={{ width: "100%" }}
              >
                <Form.Group className="mt-5">
                  <FloatingLabel
                    controlId="floatingInput"
                    label="Your Name"
                    className="mb-3 text-white"
                    style={{ fontSize: "120%"}}
                  >
                    <Form.Control
                      size="lg"
                      name="name"
                      type="text"
                      placeholder="Your Name"
                      required
                      style={{
                        backgroundColor: "transparent",
                        color: "white",
                        border: "none",
                        borderBottom: "1px solid white",
                        borderRadius: "0%",
                        marginBottom: "8%",
                
   
                      }}
                    />
                  </FloatingLabel>
                </Form.Group>

                <Form.Group className="mb-3">
                  <FloatingLabel
                    controlId="floatingInput"
                    label="Your Email Address"
                    className="mb-3 text-white"
                    style={{ fontSize: "120%" }}
                  >
                    <Form.Control
                      size="lg"
                      name="mail"
                      type="email"
                      placeholder="Your Email Address"
                      required
                      style={{
                        backgroundColor: "transparent",
                        color: "white",
                        border: "none",
                        borderBottom: "1px solid white",
                        borderRadius: "0%",
                        marginBottom: "8%",
                      }}
                    />
                  </FloatingLabel>

                  <Form.Label
                    label="Message"
                    className="text-white"
                    style={{ fontSize: "120%" }}
                  >Message</Form.Label>
                    <Form.Control
                      size="lg"
                      name="message"
                      as="textarea"
                      style={{
                        backgroundColor: "rgba(128, 128, 128, 0.5)",
                        color: "white",
                        border: "none",
                        // borderBottom: "1px solid white",
                        //borderRadius:"0%",
                        borderTopRightRadius: "",
                        borderTopLeftRadius: "",
                        borderBottomLeftRadius: "",
                        borderBottomRightRadius: "",
                        // marginBottom: "6%",
                        height: "300px",
                      }}
                    />
            
                </Form.Group>

                <div className="text-center">
                  <Button
                    className="btn btn-primary rounded-pill "
                    variant=""
                    type="submit"
                    style={{ width: "13%" }}
                  >
                    Send
                  </Button>
                </div>
              </Form>
            </Container>
          </div>

          {/* <div className={styles["contact-info"]}>
            <h3>Address:</h3>
            <p>
              330 - 5th Ave SW, 18 Floor<br></br>Calgary, AB T2P 0L4
            </p>
            <h3>Business Hours:</h3>
            <p>
              Monday - Friday<br></br>8:30AM-5:30PM MST
            </p>
            <h3>Email:</h3>
            <p>admin@skyit.services</p>
            <h3>Phone:</h3>
            <p>+1 (415) 941-6001</p>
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
          </div> */}
        </div>

        <Footer />
        <div style={{ backgroundColor: "black", height: "1px" }}></div> {/* Black color row */}
      </div>
    </>
  );
};

export default ContactForm;
