import React, { useState } from 'react';
import styles from "./Navigation.module.scss";
import Image from "next/image";
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import logo from '../../../public/assets/SkyIT-logo-vector.png'

const Navigation = () => {

    return ( 

<>
        <Navbar className={styles['home-navDiv']} expand="lg" navbar-light>
            <div className={styles["navWhole"]}>
                <div className={styles['skyit-logo']}>
                <Navbar.Brand href="/" className={styles['leftDiv']}>
                    <Image
                        src= { logo }
                        alt="navbar"
                        width="150px" height="70px"
                    />
                </Navbar.Brand>
                </div>
                <div className={styles['navbar-elements']}>
                <Navbar.Toggle className={styles["home-toggler"]}/>
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className={styles["rightDiv"]}>
                        <Nav.Link className={styles['nav-link-home']} href="/">Home</Nav.Link>
                        <Nav.Link className={styles['nav-link-home']} href="/culture">Our Culture</Nav.Link>
                        <Nav.Link className={styles['nav-link-home']} href="/leadership">Leadership</Nav.Link>
                        <Nav.Link className={styles['nav-link-home']} href="/services">Airline Services</Nav.Link>
                        <Nav.Link className={styles['nav-link-home']} href="/careers">Careers</Nav.Link>
                        <Nav.Link className={styles['nav-link']} href="/community">Community</Nav.Link>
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