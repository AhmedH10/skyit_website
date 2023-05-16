import React from "react";
import styles from "../contact/Contact.module.scss";
import { Button, Form } from "react-bootstrap";
import { FaYoutube, FaInstagram, FaLinkedin } from "react-icons/fa";
import Footer from "../shared/footer/Footer";
import Image from "next/image";
import SubmitButton from "../../public/assets/Submit-Button.svg";

const ContactForm = () => {
  return (
    <>
      <div className={styles["stars-background"]}>
        <div className={styles["contact-grid"]}>
          <div className={styles["contact-form"]}>
            <h2 className="mb-3">WE'D LOVE TO HEAR FROM YOU</h2>
            <Form
              action="mailto:admin@skyit.services?subject=Contact Us"
              method="post"
              encType="text/plain"
            >
              <Form.Group
                className="mb-3"
                style={{ display: "flex", alignItems: "baseline" }}
              >
                <Form.Label
                  style={{
                    width: "100px",
                    borderBottom: "1px solid white",
                    borderRadius: "0",
                    color: "white",
                    fontSize: "1rem",
                    lineHeight: "2",
                    verticalAlign: "bottom",
                    marginBottom: "-1px",
                  }}
                >
                  Your Name
                </Form.Label>
                <Form.Control
                  name="name"
                  type="text"
                  placeholder="Your Name"
                  required
                  style={{
                    backgroundColor: "transparent",
                    color: "white",
                    border: "none",
                    borderBottom: "1px solid white",
                    
                  }}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Your email address</Form.Label>
                <Form.Control
                  name="mail"
                  type="email"
                  placeholder="Enter e-mail address"
                  required
                  style={{
                    backgroundColor: "transparent",
                    color: "white",
                    border: "none",
                    borderBottom: "1px solid white",
                  }}
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label className={styles["form-lable-inline"]}>
                  Message
                </Form.Label>

                <Form.Control
                  name="message"
                  as="textarea"
                  placeholder="Enter message"
                  style={{
                    backgroundColor: "transparent",
                    color: "white",
                    border: "none",
                    borderBottom: "1px solid white",
                  }}
                />
              </Form.Group>

              {/* <Button variant="" type="submit"></Button> */}
              <Button variant="" type="submit">
                {/* <Image alt="submit-button" src={SubmitButton}></Image> */}
                Send
              </Button>
            </Form>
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
      </div>
    </>
  );
};

export default ContactForm;
