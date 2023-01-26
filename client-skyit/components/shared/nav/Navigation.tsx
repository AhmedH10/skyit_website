import React, { useState } from 'react';
import styles from './Navigation.module.css';
import Image from 'next/image';
import logo from '../../../public/assets/skyit-logo.png'
import { useRouter } from 'next/router'

interface Props {}

const Navigation: React.FC<Props> = () => {
    const router = useRouter()
    const [isOpen, setIsOpen] = useState(false);
    const [active, setActive] = useState(false);
    return (
        <div>
            <div className={styles.img}>
                <Image onClick={() => router.push('/')} src={logo} width="150px" height="70px"></Image>
            </div>
        <nav className={styles.nav}>
            <button
                onClick={() => setActive(!active)}
                className={active ? styles.activeburger : styles.burger}
                
            >
                    <div className={styles.line1} />
                    <div className={styles.line2} />
                    <div className={styles.line3} />
            </button>
                <ul className={active ? styles.menu : styles.closed}>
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
