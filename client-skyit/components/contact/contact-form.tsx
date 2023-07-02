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
        <h2 className={styles["title"]}></h2>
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
                      "https://website-email.azurewebsites.net/api/HttpTrigger1?code=_EUk5a8s_NP1IqYIVEmn22H7dn97LVSVDGCFkuosADK_AzFuijN7Vg==",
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
                        background: "linear-gradient(180deg, rgba(72, 167, 255, 0.14) 0%, rgba(12, 255, 255, 0.14) 100%)",
                        color: "white",
                        borderColor: "transparent",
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

                <div className={`buttonContainer ${styles.buttonContainer}`}>
                  <Button
                    className="btn"
                    variant=""
                    type="submit"
                    style={{ border: "none", background: "none", padding: 0,  height: '50'}}
                    >
                  <img
                    src="https://www.linkpicture.com/q/contact-send-button.png"
                    className={styles.buttonImage}
                      />
                </Button>
                </div>
              </Form>
            </Container>
          </div>

          <Row
            className="d-flex justify-content-between"
            style={{ marginTop: "9%", marginBottom: "7%" }}
            >
            <Col xs={6}  className="text-white">
            <div>
                  <h4 className={styles.address}>Address</h4>
                </div>
            <div className={styles['body']}>
                <div>18 Floor, 330-5th Ave SW,</div>
                <div>Calgary, AB T2P 0L4</div>
                <div>Monday-Friday</div>
                <div>8:30AM-5:30PM</div>
              </div>
            </Col>
            <Col xs={6} className="text-white text-end">
                <div>
                  <h4 className={styles.hours}>Contact Information</h4>
                </div>
                <div className={styles['body']}>
                <div>Email: partners@skyit.services</div>
                <div>Phone: 403-607-9747</div>
              </div>
            </Col>
          </Row>



          
        </div>

        <Footer />
      </div>
    </>
  );
};

export default ContactForm;
