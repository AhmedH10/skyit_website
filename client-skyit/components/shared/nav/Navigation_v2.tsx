import React, { useState } from 'react';
import styles from "./Navigation.module.scss";
import Image from "next/image";
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import logo from '../../../public/assets/White SkyIT logo.png'
import { FaBars, FaTimes } from 'react-icons/fa';


const Navigation = () => {

    const [isCollapsed, setIsCollapsed] = useState(false);

    const handleToggle = () => {
      setIsCollapsed(!isCollapsed);

      let rootElement = document.getElementsByTagName("html")
    //   let overlayScroll = document.getElementsByClassName("home-overlay")

    // let overlayScroll = document.querySelectorAll<HTMLElement>('.home-overlay')

      if(!isCollapsed)
      {
        console.log(rootElement)
        // console.log(overlayScroll)
        if (rootElement[0] !==null)
        {

        
            rootElement[0].style.overflowY = "hidden";
            // rootElement[0].style.height="100vh"
            // overlayScroll.item(0).style.overflow="auto";
            // overlayScroll[0].setAttribute("overflowY", "auto");
        // let rootElement = document.querySelector(':root')
        }
        
      }

      else {
        if(rootElement[0]!==null)
            rootElement[0].style.overflowY = "visible";
            // overlayScroll.item(0).style.overflow="hidden";
            // overlayScroll[0].setAttribute("overflowY", "hidden");
      }
    };

    return (

        <>
        {isCollapsed && <div className={styles['overlay']}></div>}
        <Navbar className={styles['mainDiv']} expand="lg" navbar-light>
            <div className={styles['defaultLeftDiv']}>
                <div className={styles['image']}>
                    <Image
                        className = {styles['skyitLogo']}
                        src= { logo }
                        alt="navbar"
                    />
                </div>
            </div>
            <div className={styles["defaultRightDiv"]}>
                <Navbar.Toggle
                    as={isCollapsed ? FaTimes : FaBars} // Use FaBars component from react-icons
                    className={styles['toggle-icon']}
                    onClick={handleToggle}
                />
                <Navbar.Collapse id="basic-navbar-nav" className={`${styles['nav-items-wrapper']} ${isCollapsed ? 'show' : ''}`}>
                    <div className={styles['defaultRightDiv']}>
                        <Nav className="ms-auto">
                            <Nav.Link className={styles['nav-link']} href="/">Home</Nav.Link>
                            <Nav.Link className={styles['nav-link']} href="/leadership">Leadership</Nav.Link>
                            <Nav.Link className={styles['nav-link']} href="/services">Our Services</Nav.Link>
                            <Nav.Link className={styles['nav-link']} href="/community">Community</Nav.Link>
                            <Nav.Link className={styles['nav-link']} href="/sustainability">Sustainability</Nav.Link>
                            <Nav.Link className={styles['nav-link']} href="/careers">Careers</Nav.Link>
                            <Nav.Link className={styles['nav-link']} href="/contact-us">Contact Us</Nav.Link>
                        </Nav>
                    </div>
                </Navbar.Collapse>
            </div>
        </Navbar>
        </>
    );
};

export default Navigation;