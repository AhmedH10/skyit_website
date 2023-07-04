import styles from "../footer/Footer.module.scss";
import Nav from 'react-bootstrap/Nav';
import Image from "next/image";
import logo from "../../../public/assets/skyit-icon.png";
import { Row, Container,Col } from "react-bootstrap";
import { FaYoutube, FaInstagram, FaLinkedin, FaEnvelope } from "react-icons/fa";
import Youtube from "../../../public/assets/YouTube.png";
import Linkedin from "../../../public/assets/LinkedIn.png";
import Instagram from "../../../public/assets/Instagram.png";
import Mail from "../../../public/assets/Email.png";
import Line from "../../../public/assets/Vector 168.png"
import iconsLine from "../../../public/assets/Vector 319 (2).png"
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
            height={320}
            width={600}
          />
        </div>
            
           
    <div className={styles["icons"]}>
      <div className={styles["icons-container"]}>
    {/* <div className={styles["icons-line1"]}></div> */}
    <div><h6  className={styles["icons-header"]}>Connect with us:</h6></div>

    <div className={styles['image-icons']}>

      <p className={styles["icons-picture1"]}>
        <span className={styles["highlight"]}>
          <Image
          src={Youtube}
          height={60}
          width={70}
          />
        </span>
      </p>

      <p className={styles["icons-picture"]}>
        <span className={styles["highlight"]}>
          <Image
          src={Instagram}
          height={60}
          width={70}
          />
        </span>
      </p>

      <p className={styles["icons-picture"]}>
        <span className={styles["highlight"]}>
          <Image
          src={Linkedin}
          height={60}
          width={70}
          />
        </span>
      </p>

      <p className={styles["icons-picture"]}>
        <span className={styles["highlight"]}>
          <Image
          src={Mail}
          height={60}
          width={70}
          />
        </span>
      </p>
    </div>
    <div className={styles['icons-line']}>
      <Image
        src={iconsLine}
        alt="image"
        height={120}
        />
    </div>
    {/* <div className={styles["icons-line2"]}></div> */}
    </div>
  </div>
  
        

        <div className={styles['footer-text']}>
          <h4 className={styles['footer-top']}>PIONEERING AVIATION TECHNOLOGY OF THE FUTURE</h4>
          <h5 className={styles['footer-bottom']}>SkyIT is a Proud Subsidiary of GBCS Group</h5>
        </div>



        {/*<div className={styles["icons"]}>
          <FaYoutube style={{ marginRight: "5%" }}></FaYoutube>
          <FaInstagram style={{ marginRight: "5%" }}></FaInstagram>
          <FaLinkedin style={{ marginRight: "5%" }}></FaLinkedin>
          <FaEnvelope style={{ marginRight: "0%" }}></FaEnvelope>
  </div>*/}

  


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
