import styles from "../footer/Footer.module.scss";
import Nav from 'react-bootstrap/Nav';
import Image from "next/image";
import logo from "../../../public/assets/White-SkyIT-logo.png"
import { FaYoutube, FaInstagram, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <>
      <div className={styles['wholeDiv']}>
        <hr className={styles['footer-line']}></hr>
        <div className={styles['image']}>
          <Image
            className={styles['skyItLogo']}
            src={logo}
            alt="navbar"

          />
        </div>

        <div className={styles['footer-text']}>
          <h4 className={styles['footer-top']}>PIONEERING AVIATION TECHNOLOGY OF THE FUTURE</h4>
          <h5 className={styles['footer-bottom']}>SkyIT is a Proud Subsidiary of GBCS Group</h5>
        </div>



        <div className={styles["icons"]}>
          <FaYoutube style={{ marginRight: "5%" }}></FaYoutube>
          <FaInstagram style={{ marginRight: "5%" }}></FaInstagram>
          <FaLinkedin style={{ marginRight: "5%" }}></FaLinkedin>
          <FaEnvelope style={{ marginRight: "0%" }}></FaEnvelope>
        </div>


        {/*<Nav className={styles["footer"]}>
            <Nav.Link className={styles['nav-link']} href="/">Home</Nav.Link>
            <Nav.Link className={styles['nav-link']} href="/sustainability">Sustainability</Nav.Link>
            <Nav.Link className={styles['nav-link']} href="/sustainability-plus">Sustainability+</Nav.Link>
            <Nav.Link className={styles['nav-link']} href="/leadership">Leadership</Nav.Link>
            <Nav.Link className={styles['nav-link']} href="/services">Airline Services</Nav.Link>
            <Nav.Link className={styles['nav-link']} href="/careers">Careers</Nav.Link>
            <Nav.Link className={styles['nav-link']} href="/community">Community</Nav.Link>
            <Nav.Link className={styles['nav-link']} href="/contact-us">Contact Us</Nav.Link>
  </Nav>*/}

        {/*<h3 className={styles["text-bottom"]}>SkyIT 2023 - Powered by GBCS Group LTD.</h3>*/}
        <h3 className={styles["text-bottom"]}>
          <ul>
            <li>Privacy</li>
            <li>Legal</li>
            <li>Careers</li>
            <li>Contact</li>
          </ul>
        </h3>
      </div>
    </>
  );
};

export default Footer;
