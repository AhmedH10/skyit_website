import Link from "next/link";
import Container from "react-bootstrap/Container";
import styles from "../footer/Footer.module.scss";
import { FaYoutube, FaInstagram, FaLinkedin } from "react-icons/fa";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

const Footer = () => {
  return (
    <>
      {/* <Container className={styles["footer-container"]}>
        <div className={styles["footer-content"]}>
          <Row>
            <Col sm="3">
              <Row className={styles["footer-links"]}>
                <Link href={"/careers"}>Careers</Link>
                <a href="#" target="_blank">
                  Privacy Policy
                </a>
              </Row>
              <Row className={styles["footer-socials"]}>
                <p>Find us on:</p>
                <div className={styles["footer-social-links"]}>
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
              <Row>
                <div className={styles["gbcs-section"]}>
                  <a
                    href="https://www.gbcsgroup.com/"
                    rel="noreferrer"
                    target="_blank"
                  >
                    <img
                      src="../assets/gbcs-logo.png"
                      alt=""
                      width="57"
                      height="80"
                    />
                  </a>
                  <p>A Proud Subsidiary of GBCS Group Ltd.</p>
                </div>
              </Row>
            </Col>
            <Col md="4" className={styles["skyit-section"]}>
              <a href="https://skyit.services/">
                <img src="../assets/skyit-logo-vector.png" alt="" />
              </a>
              <p>
                Pioneering aviation technology<br></br>of the future
              </p>
            </Col>
            <Col md={1}></Col>
          </Row>
        </div>
      </Container> */}

      <div className={styles["footer-grid"]}>
        <div className={styles["grid-links"]}>
          <Link href={"/careers"}>Careers</Link>
          <br></br>
          <a href="#" target="_blank">
            Privacy Policy
          </a>
        </div>
        <div className={styles["grid-socials"]}>
          <p>Find us on:</p>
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
        <div className={styles["grid-skyit"]}>
          <a href="https://skyit.services/">
            <img src="../assets/skyit-logo-vector.png" alt="" />
          </a>
          <p>
            Pioneering aviation technology<br></br>of the future
          </p>
        </div>
        <div className={styles["grid-gbcs"]}>
          <a href="https://www.gbcsgroup.com/" rel="noreferrer" target="_blank">
            <img src="../assets/gbcs-logo.png" alt="" width="57" height="80" />
          </a>
          <p>A Proud Subsidiary of GBCS Group Ltd.</p>
        </div>
      </div>
    </>
  );
};

export default Footer;
