import React, { useState } from 'react';
import styles from "./Navigation.module.scss";
import Image from "next/image";
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import logo from '../../../public/assets/SkyIT-logo-vector.png'

const Navigation = () => {

    return (

        <>
        <Navbar className={styles['mainDiv']} expand="lg" navbar-light>
                <Navbar.Brand href="/" className={styles['defaultLeftDiv']}>
                    <Image
                        src= { logo }
                        alt="navbar"
                        width="150px" height="70px"
                    />
                </Navbar.Brand>
                <Navbar.Toggle className= {styles["toggler"]} toggle-light/>
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto">
                        <Nav.Link className={styles['nav-link']} href="/">Home</Nav.Link>
                        <Nav.Link className={styles['nav-link']} href="/culture">Our Culture</Nav.Link>
                        <Nav.Link className={styles['nav-link']} href="/leadership">Leadership</Nav.Link>
                        <Nav.Link className={styles['nav-link']} href="/services">Airline Services</Nav.Link>
                        <Nav.Link className={styles['nav-link']} href="/careers">Careers</Nav.Link>
                        <Nav.Link className={styles['nav-link']} href="/community">Community</Nav.Link>
                        <Nav.Link className={styles['nav-link']} href="/contact-us">Contact Us</Nav.Link>
                    </Nav>
                </Navbar.Collapse>
        </Navbar>
        </>
    );
};

export default Navigation;