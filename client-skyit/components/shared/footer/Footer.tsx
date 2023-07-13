import styles from "../footer/Footer.module.scss";
import { useRouter } from "next/router";
import Nav from 'react-bootstrap/Nav';
import Image from "next/image";
import Link from 'next/link';
import logo from "../../../public/assets/skyit-icon.png";
import { Row, Container,Col } from "react-bootstrap";
import { FaYoutube, FaInstagram, FaLinkedin, FaEnvelope } from "react-icons/fa";
import Youtube from "../../../public/assets/YouTube.png";
import Linkedin from "../../../public/assets/LinkedIn.png";
import Instagram from "../../../public/assets/Instagram.png";
import Mail from "../../../public/assets/Email.png";
import Line from "../../../public/assets/Vector 168.png"
import iconsLine from "../../../public/assets/Vector 319 (2).png"
import iconLine from "../../../public/assets/iconsLine.svg";

const Footer = () => {

  const router = useRouter();

  const handleLinkedInClick = () => {
    window.open("https://www.linkedin.com/company/skyit-services");
  }

  const handleInstagramClick = () => {
    window.open("https://www.instagram.com/skyit.services/?hl=en");
  }

  const handleYoutubeClick = () => {
    window.open("https://www.youtube.com/@gbcsgroupmedia1472/videos");
  }

  const handleContactClick = () => {
    router.push('/contact-us');
  };

  const handlePrivacyClick = () => {
    window.open('privacy.pdf', '_blank');
  };

  const handleCareersClick = () => {
    router.push('/careers');
  };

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
            sizes="100vw"
          />
        </div>
            
           
    <div className={styles["icons"]}>
      <div className={styles["icons-container"]}>
    {/* <div className={styles["icons-line1"]}></div> */}
    <div><h6  className={styles["icons-header"]}>Connect with us:</h6></div>

    <div className={styles['image-icons']}>

    <p className={styles["icons-picture1"]}>
        <span className={styles["highlight"]}>
          <button className={styles["image-button"]} onClick={handleLinkedInClick}>
            <Image
            src={Linkedin}
            height={60}
            width={70}
            alt="Linkedin"
            />
          </button>
        </span>
      </p>

      <p className={styles["icons-picture"]}>
        <span className={styles["highlight"]}>
          <button className={styles["image-button"]} onClick={handleInstagramClick}>
            <Image
            src={Instagram}
            height={60}
            width={70}
            alt="Instagram"
            />
          </button>
        </span>
      </p>

      <p className={styles["icons-picture"]}>
        <span className={styles["highlight"]}>
          <button className={styles["image-button"]} onClick={handleYoutubeClick}>
            <Image
            src={Youtube}
            height={60}
            width={70}
            alt="Youtube"
            />
          </button>
        </span>
      </p>

      <p className={styles["icons-picture"]}>
        <span className={styles["highlight"]}>
        <button className={styles["image-button"]} onClick={handleContactClick}>
          <Image
          src={Mail}
          height={60}
          width={70}
          alt="Email"
          />
          </button>
        </span>
      </p>
    </div>
    <div className={styles['icons-line']} style={{pointerEvents: "none"}}>
      <Image
        src={iconLine}
        alt="image"
        sizes="100vw"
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
        <h3 className={styles['text-bottom']}>
          <ul>
            <li>
              <button onClick={handlePrivacyClick} style={{ border: 'none', fontFamily: 'Inter', background: 'none', color: 'white', cursor: 'pointer'}}>Privacy</button>
            </li>
            <li>
              <button onClick={handleCareersClick} style={{ border: 'none', fontFamily: 'Inter', background: 'none', color: 'white', cursor: 'pointer'}}>Careers</button>
            </li>
            <li>
              <button onClick={handleContactClick} style={{ border: 'none', fontFamily: 'Inter',background: 'none', color: 'white', cursor: 'pointer'}}>Contact</button>
            </li>
          </ul>
        </h3>
      </div>
    </>
  );
};

export default Footer;
