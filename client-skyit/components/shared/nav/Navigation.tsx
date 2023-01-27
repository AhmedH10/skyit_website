import React, { useState } from 'react';
import styles from './Navigation.module.css';
import Image from 'next/image';
import logo from '../../../public/assets/skyit-logo.png'

interface Props {}

const Navigation: React.FC<Props> = () => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div>
            <div className={styles.img}>
                <Image src={logo} width="150px" height="70px"></Image>
            </div>
        <nav className={styles.nav}>
            <button
                className={styles.burger}
                onClick={() => setIsOpen(!isOpen)}
            >
                    <div className={styles.line1} />
                    <div className={styles.line2} />
                    <div className={styles.line3} />
            </button>
                <ul className={`${styles.menu} ${isOpen ? styles.open : styles.closed}`}>
                        <li className={styles.li1}>
                            <a className={styles.a} href="/culture">Our Culture</a>
                        </li>
                        <li className={styles.li}>
                            <a className={styles.a} href="/services">Airline Services</a>
                        </li>
                        <li className={styles.li}>
                            <a className={styles.a} href="/contact-us">Contact Us</a>
                        </li>
                </ul>
        </nav>
        </div>
    );  
};

export default Navigation;
