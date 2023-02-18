import Link from "next/link";
import Container from "react-bootstrap/Container";
import styles from "../footer/Footer.module.scss";
import { FaYoutube, FaInstagram, FaLinkedin } from "react-icons/fa";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

const Footer = () => {
  return (
    <>
      <Container className={styles["footer-container"]}>
        <div className={styles["footer-content"]}>
          <Row>
            <Col sm="3" className={styles["colored-section"]}>
              <Row className={styles["footer-links"]}>
                {/* Check for working link */}
                <Link href={"/careers"}>Careers</Link>
                {/* Waiting for PDF asset for privacy policy */}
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
      </Container>
    </>
  );
};

export default Footer;
