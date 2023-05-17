import React, { useState } from 'react';
import styles from "./Navigation.module.scss";
import Image from "next/image";
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import Offcanvas from 'react-bootstrap/Offcanvas';
import Button from 'react-bootstrap/Button';
import logo from '../../../public/assets/skyit-logo.png'

const Navigation = () => {

    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    return ( 
        <>
            <Container fluid className={styles['top-nav']}>
                         <Navbar.Brand href="/" className={styles['skyIT-brand']}>
                        <img
                            src= {"/assets/skyit-logo.png"}
                            alt="navbar"
                            width={"150px"} height={"70px"}
                        />
                        </Navbar.Brand>
                        <Navbar.Toggle className={styles['navbar-toggler']} onClick={handleShow}/>
                        <Navbar.Offcanvas
                            className={styles['menu']}
                            show={show} onHide={handleClose}
                            placement="end"
                        >
                            <Offcanvas.Header className={styles['btn-close']} onClick={handleClose}>
                            </Offcanvas.Header>
                            <Offcanvas.Title>
                            
                            </Offcanvas.Title>
                            <Offcanvas.Body>
                            <Nav className={styles['navbar-nav']}>
                            <Nav.Link className={styles['nav-link']} href="/">Home</Nav.Link>
                            <Nav.Link className={styles['nav-link']} href="/culture">Our Culture</Nav.Link>
                            <Nav.Link className={styles['nav-link']} href="/services">Airline Services</Nav.Link>
                            <Nav.Link className={styles['nav-link']} href="/careers">Careers</Nav.Link>
                            <Nav.Link className={styles['nav-link']} href="/contact-us">Contact Us</Nav.Link>
                            </Nav>
                            </Offcanvas.Body> 
                         </Navbar.Offcanvas>
                    </Container>
        </>
    );
};

export default Navigation;