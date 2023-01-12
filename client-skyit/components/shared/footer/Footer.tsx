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
            <Col>
              <Row className={styles["footer-section-1"]}>
                {/* <a href="">Careers</a> */}
                {/* <a href="">Privacy Policy</a> */}
                <Link href={"/careers"}>Careers</Link>
                <Link href={"/careers"}>Privacy Policy</Link>
              </Row>
              <Row className={styles["footer-section-2"]}>
                <p>Find us on:</p>
                <div className={styles["footer-socials"]}>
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
                  <a href="https://www.gbcsgroup.com/">
                    <img
                      src="../assets/gbcs-logo-tmp.png"
                      alt=""
                      width="57"
                      height="80"
                    />
                  </a>

                  {/* <p style={{ lineHeight: 9, padding: 20 }}>
                    A Proud Subsidiary of GBCS Group Ltd.
                  </p> */}
                  <p>A Proud Subsidiary of GBCS Group Ltd.</p>
                </div>
              </Row>
            </Col>
            <Col md={5} className={styles["skyit-section"]}>
              <a href="https://skyit.services/">
                <img src="../assets/skyit-logo.png" alt="" />
              </a>

              <p>
                Pioneering aviation technology<br></br> of the future
              </p>
            </Col>
            {/* Creating spacing for the background clip */}
            <Col sm={3}></Col>
          </Row>
        </div>
      </Container>
    </>
  );
};

export default Footer;
