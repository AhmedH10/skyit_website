import React from "react";
import styles from "../contact/Contact.module.scss";
import { Button, Form } from "react-bootstrap";
import { FaYoutube, FaInstagram, FaLinkedin } from "react-icons/fa";
import Footer from "../shared/footer/Footer";
import Image from "next/image";
import SubmitButton from "../../public/assets/SkyIT_Button_Submit.png"

const ContactForm = () => {
  return (
    <>
      <div className={styles["stars-background"]}>
        <h2>Get in touch with us!</h2>
        <div className={styles["contact-grid"]}>
          <div className={styles["contact-form"]}>
            <Form
              action="mailto:admin@skyit.services?subject=Contact Us"
              method="post"
              encType="text/plain"
            >
              <Form.Group className="mb-3">
                <Form.Label>Your Name</Form.Label>
                <Form.Control
                  name="name"
                  type="text"
                  placeholder="Enter Name"
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Your email address</Form.Label>
                <Form.Control
                  name="mail"
                  type="email"
                  placeholder="Enter e-mail address"
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Subject</Form.Label>
                <Form.Control
                  name="subject"
                  type="text"
                  placeholder="Enter subject heading"
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Your Message</Form.Label>
                <Form.Control
                  name="message"
                  as="textarea"
                  rows={11}
                  placeholder="Enter message"
                />
              </Form.Group>

              {/* <Button variant="" type="submit"></Button> */}
              <Button variant="" type="submit">
                <Image alt="submit-button" src={SubmitButton}></Image>
              </Button>
            </Form>
          </div>

          <div className={styles["contact-info"]}>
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
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
};

export default ContactForm;
