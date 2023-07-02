import React, { useState, useRef, useEffect } from 'react';
import styles from "./Navigation.module.scss";
import Image from "next/image";
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import logo from '../../../public/assets/White SkyIT logo.png'
import { FaBars, FaTimes } from 'react-icons/fa';


const Navigation = () => {

    const [isCollapsed, setIsCollapsed] = useState(false);
    // const [windowSize, setWindowSize] = useState([window.innerWidth, window.innerHeight])

    const handleToggle = () => {
        setIsCollapsed(!isCollapsed);
      
        if (!isCollapsed) {
          let isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
          let rootElement: HTMLElement | null = document.getElementsByTagName("html")[0];
      
          if (isMobile && rootElement && window.innerHeight !== 280 && window.innerWidth !== 653) {
            rootElement.style.overflowY = "hidden";
            rootElement.style.position = "fixed";
            rootElement.style.height = "100%";
      
            // Enable scrolling within the collapsed menu
            let navItemsWrapper: HTMLElement | null = document.querySelector(`.${styles['nav-items-wrapper']}`);
            if (navItemsWrapper) {
              navItemsWrapper.style.overflowY = "auto";
      
              // Set different max heights based on orientation
              if (window.innerHeight > window.innerWidth) {
                navItemsWrapper.style.maxHeight = "80vh"; // Portrait mode
              } else {
                navItemsWrapper.style.maxHeight = "60vh"; // Landscape mode
              }
      
              navItemsWrapper.style.padding = "0 50vw"; // Adjust the padding-right value as needed
            }
          } else {
            // Reset scrolling when navbar is not collapsed
            let navItemsWrapper: HTMLElement | null = document.querySelector(`.${styles['nav-items-wrapper']}`);
            if (navItemsWrapper) {
              navItemsWrapper.style.overflowY = "visible";
              navItemsWrapper.style.maxHeight = "none";
              navItemsWrapper.style.padding = "0"; // Reset the padding-right value
            }
          }
        } else {
          let rootElement: HTMLElement | null = document.getElementsByTagName("html")[0];
      
          if (rootElement) {
            rootElement.style.overflowY = "visible";
            rootElement.style.position = "static";
            rootElement.style.height = "auto";
      
            // Reset scrolling within the collapsed menu
            let navItemsWrapper: HTMLElement | null = document.querySelector(`.${styles['nav-items-wrapper']}`);
            if (navItemsWrapper) {
              navItemsWrapper.style.overflowY = "visible";
              navItemsWrapper.style.maxHeight = "none";
              navItemsWrapper.style.paddingRight = "0"; // Reset the padding-right value
            }
          }
        }
      };      
      
    // useEffect(()=>{
    //     const windowHeight = () => {
    //         const handleWindowSize = () => {setWindowSize([window.innerWidth, window.innerHeight])}
    //         window.addEventListener('resize', handleWindowSize)
    //       }

    //       windowHeight();
    // }, [])

    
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