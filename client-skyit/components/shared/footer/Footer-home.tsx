import styles from "../footer/Footer.module.scss";
import Nav from 'react-bootstrap/Nav';


const FooterHome = () => {
  return (
      <>
      <div className={styles['home-wholeDiv']}>
        <h3 className={styles["text-top"]}>SkyIT is a Proud Subsidiary of GBCS Group Ltd</h3>
        <Nav className={styles["footer"]}>
            <Nav.Link className={styles['nav-link']} href="/">Home</Nav.Link>
            <Nav.Link className={styles['nav-link']} href="/culture">Our Culture</Nav.Link>
            <Nav.Link className={styles['nav-link']} href="/services">Airline Services</Nav.Link>
            <Nav.Link className={styles['nav-link']} href="/careers">Careers</Nav.Link>
            <Nav.Link className={styles['nav-link']} href="/contact-us">Contact Us</Nav.Link>
        </Nav>
        <h3 className={styles["text-bottom"]}>SkyIT 2023 - Powered by GBCS Group LTD.</h3>
      </div>
    </>
  );
};

export default FooterHome;
