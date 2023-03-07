import React, { useState } from 'react';
import styles from './Navigation.module.css';
import Image from 'next/image';
import logo from '../../../public/assets/skyit-logo.png'
import { useRouter } from 'next/router'
import Nav from 'react-bootstrap/Nav';


interface Props {}

const Navigation: React.FC<Props> = () => {
    const router = useRouter()
    const [isOpen, setIsOpen] = useState(false);
    const [active, setActive] = useState(false);
    return (
        <div className={styles.navbar_container}>
            <div className={styles.img}>
                <Image onClick={() => router.push('/')} src={logo} alt="" width="150px" height="70px"></Image>
            </div>
        <Nav className={styles.nav}>
            <button
                onClick={() => setActive(!active)}
                className={active ? styles.activeburger : styles.burger}
                
            >
                    <div className={styles.line1} />
                    <div className={styles.line2} />
                    <div className={styles.line3} />
            </button>
                {active? <div className={styles.semitransparentLayer}></div> : null }
                <ul className={active ? styles.menu : styles.closed}>
                        <li className={styles.li1}>
                            <Nav.Link className={styles.a} href="/culture">Our Culture</Nav.Link>
                        </li>
                        <li className={styles.li}>
                            <Nav.Link className={styles.a} href="/services">Airline Services</Nav.Link>
                        </li>
                        <li className={styles.li}>
                            <Nav.Link className={styles.a} href="/contact-us">Contact Us</Nav.Link>
                        </li>
                </ul>
        </Nav>
        </div>
    );  
};

export default Navigation;
