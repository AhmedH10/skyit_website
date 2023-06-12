import styles from "../footer/Footer.module.scss";
import Nav from 'react-bootstrap/Nav';
import Image from "next/image";
import logo from "../../../public/assets/GBCS-Logo.png"

const Footer = () => {
  return (
      <>
      <div className={styles['wholeDiv']}>
        <hr className={styles['footer-line']}></hr>
        <div className={styles['image']}>
          <Image
            className = {styles['gbcsLogo']}
            src= { logo }
            alt="navbar"
          />
        </div>
        <h3 className={styles["text-top"]}>SkyIT is a Proud Subsidiary of GBCS Group Ltd</h3>
        <Nav className={styles["footer"]}>
            <Nav.Link className={styles['nav-link']} href="/">Home</Nav.Link>
            <Nav.Link className={styles['nav-link']} href="/sustainability">Sustainability</Nav.Link>
            <Nav.Link className={styles['nav-link']} href="/sustainability-plus">Sustainability+</Nav.Link>
            <Nav.Link className={styles['nav-link']} href="/leadership">Leadership</Nav.Link>
            <Nav.Link className={styles['nav-link']} href="/services">Airline Services</Nav.Link>
            <Nav.Link className={styles['nav-link']} href="/careers">Careers</Nav.Link>
            <Nav.Link className={styles['nav-link']} href="/community">Community</Nav.Link>
            <Nav.Link className={styles['nav-link']} href="/contact-us">Contact Us</Nav.Link>
        </Nav>
        <h3 className={styles["text-bottom"]}>SkyIT 2023 - Powered by GBCS Group LTD.</h3>
      </div>
    </>
  );
};

export default Footer;
