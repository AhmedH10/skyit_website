import React from "react";
import styles from "../contact/Contact.module.scss";
import {
  Button,
  Form,
  FloatingLabel,
  Container,
  Row,
  Col,
} from "react-bootstrap";
import { FaYoutube, FaInstagram, FaLinkedin, FaFacebook } from "react-icons/fa";
import Footer from "../shared/footer/Footer";
import Image from "next/image";
import SubmitButton from "../../public/assets/Submit-Button.svg";
//import { Container } from "react-bootstrap/lib/Tab";
//import { Container } from "react-bootstrap/lib/Tab";

const ContactForm = () => {
  return (
    <>
      <div className={styles["stars-background"]}>
        <h2 className={styles["title"]}>We&apos;d love to hear from you!</h2>
        <div className={styles["contact-grid"]}>
          <div>
            <Container>
              <Form
                onSubmit={async (event) => {
                  event.preventDefault();

                  const form = event.target as HTMLFormElement;
                  const data = {
                    name: (
                      form.elements.namedItem("name") as HTMLInputElement
                    ).value.toString(),
                    email: (
                      form.elements.namedItem("mail") as HTMLInputElement
                    ).value.toString(),
                    message: (
                      form.elements.namedItem("message") as HTMLTextAreaElement
                    ).value.toString(),
                  };

                  try {
                    const response = await fetch(
                      "https://gbcsmails-miqipei.vercel.app/api/mail",
                      {
                        method: "POST",
                        body: JSON.stringify(data),
                      }
                    );

                    if (response.ok) {
                      alert("Message sent successfully.");
                      console.log("Email sent successfully.");
                    } else {
                      const errorData = await response.json();
                      console.error("Error sending email:", errorData.errors);
                    }
                  } catch (error) {
                    console.error("Error sending email:", error);
                  }
                }}
              >
                <Form.Group className="mt-5">
                  <FloatingLabel
                    controlId="floatingInput"
                    label="Your Name"
                    className="mb-3 text-white"
                    style={{ fontSize: "120%" }}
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
                        // marginBottom: "8%",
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
                        // marginBottom: "8%"
                      }}
                    />
                  </FloatingLabel>

                  <FloatingLabel
                    controlId="floatingInput"
                    label="Message"
                    className="mb-3 text-white"
                    style={{ fontSize: "120%" }}
                  >
                    <Form.Control
                      size="lg"
                      name="message"
                      as="textarea"
                      placeholder="Message"
                      style={{
                        background: "linear-gradient(180deg, rgba(72, 167, 255, 0.2) 0%, rgba(12, 255, 255, 0.2) 100%)",
                        color: "white",
                        border: "",
                        borderBottom: "",
                        //borderRadius:"0%",
                        borderTopRightRadius: "",
                        borderTopLeftRadius: "",
                        borderBottomLeftRadius: "",
                        borderBottomRightRadius: "",
                        marginBottom: "12%",
                        height: "200px",
                      }}
                    />
                  </FloatingLabel>
                </Form.Group>

                <div className="buttonContainer text-center">
                  <Button
                    className="btn "
                    variant=""
                    type="submit"
                    style={{
                      border: "1.4px solid rgba( 255, 255, 255, 0.18 )",
                      boxShadow: "0 8px 32px 0 rgba( 31, 38, 135, 0.37 )",
                      background: "linear-gradient(to right, gray, black)",
                      width: "40%",
                      fontSize: "1.8rem",
                      fontWeight: "bold",
                      color: "white",
                      marginBottom: "12%",
                      borderRadius: "20px",
                    }}
                  >
                    Send
                  </Button>
                </div>
              </Form>
            </Container>
          </div>

          <Row
            className="d-flex justify-content-center align-items-center"
            style={{ marginBottom: "7%" }}
          >
            <Col xs={6} className="text-white text-center">
              <div style={{ marginLeft: "25%", fontSize: "170%" }}>
                <div>
                  <h4 className={styles.address}>Address:</h4>
                </div>
                <div>330-5th Ave SW, 18 Floor</div>
                <div>Calgary, AB T2P 0L4</div>
              </div>
            </Col>
            <Col xs={6} className="text-white text-center">
              <div style={{ marginRight: "25%", fontSize: "170%" }}>
                <div>
                  <h4 className={styles.hours}>Buisness Hours:</h4>
                </div>
                <div>Monday-Friday</div>
                <div>8:30AM-5:30PM</div>
              </div>
            </Col>
          </Row>

          <Row>
            <Col xs={12} className="text-white text-center">
              <div style={{ fontSize: "180%", marginBottom: "2%" }}>
                <h4 className={styles.email}>Email:&nbsp;</h4>
                admin@gbcsgroup.com
              </div>
            </Col>
          </Row>

          <Row>
            <Col
              xs={12}
              className="d-flex justify-content-center align-items-center"
            >
              <FaFacebook
                style={{
                  color: "white",
                  marginRight: "2%",
                  fontSize: "350%",
                  borderRadius: "none",
                }}
              ></FaFacebook>
              <FaInstagram
                style={{ color: "white", marginRight: "2%", fontSize: "350%" }}
              ></FaInstagram>
              <FaLinkedin
                style={{ color: "white", fontSize: "350%" }}
              ></FaLinkedin>
            </Col>
          </Row>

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
