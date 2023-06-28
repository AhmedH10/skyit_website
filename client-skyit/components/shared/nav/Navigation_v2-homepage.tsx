import React, { useState } from 'react';
import styles from "./Navigation.module.scss";
import Image from "next/image";
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import logo from '../../../public/assets/SkyIT-logo-vector.png'
import { FaBars, FaTimes } from 'react-icons/fa';

const Navigation = () => {
    const [isCollapsed, setIsCollapsed] = useState(false);

    const handleToggle = () => {
      setIsCollapsed(!isCollapsed);
      let rootElement = document.getElementsByTagName("html")

      if(!isCollapsed)
      {
        console.log(rootElement)
        if (rootElement[0] !==null)
        {

        
            rootElement[0].style.overflowY = "hidden";
        // let rootElement = document.querySelector(':root')
        }
        
      }

      else {
        if(rootElement[0]!==null)
            rootElement[0].style.overflowY = "visible";
      }
    }

    return ( 

<>
        {isCollapsed && <div className={styles['home-overlay']}></div>}
        <Navbar className={styles['home-navDiv']} expand="lg" navbar-light>
            <div className={styles["navWhole"]}>
                <div className={styles['leftDiv']}>
                    <div className={styles['home-image']}>
                        <Image
                            className = {styles['skyitLogo']}
                            src= { logo }
                            alt="navbar"
                        />
                    </div>
                </div>
                <div className={styles['navbar-elements']}>
                <Navbar.Toggle
                    as={isCollapsed ? FaTimes : FaBars} // Use FaBars component from react-icons
                    className={styles['home-toggler']}
                    onClick={handleToggle}
                />
                <Navbar.Collapse id="basic-navbar-nav" className={`${styles['home-nav-items-wrapper']} ${isCollapsed ? 'show' : ''}`}>
                    <Nav className={styles["rightDiv"]}>
                        <Nav.Link className={styles['nav-link-home']} href="/">Home</Nav.Link>
                        <Nav.Link className={styles['nav-link-home']} href="/sustainability">Sustainability</Nav.Link>
                        {/* <Nav.Link className={styles['nav-link-home']} href="/sustainability-plus">Sustainability+</Nav.Link> */}
                        <Nav.Link className={styles['nav-link-home']} href="/leadership">Leadership</Nav.Link>
                        <Nav.Link className={styles['nav-link-home']} href="/services">Airline Services</Nav.Link>
                        <Nav.Link className={styles['nav-link-home']} href="/careers">Careers</Nav.Link>
                        <Nav.Link className={styles['nav-link-home']} href="/community">Community</Nav.Link>
                        <Nav.Link className={styles['nav-link-home']} href="/contact-us">Contact Us</Nav.Link>
                    </Nav>
                </Navbar.Collapse>
                </div>
            </div>
        </Navbar>
        </>
    );
};

export default Navigation;