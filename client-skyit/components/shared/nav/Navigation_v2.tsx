import React, {useState, useEffect} from 'react';
import styles from "./Navigation.module.scss";
import Image from "next/image";
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import logo from '../../../public/assets/skyit-icon.png'
import {FaBars, FaTimes} from 'react-icons/fa';
import { useRouter } from 'next/router';

const Navigation = () => {
    const router = useRouter();
    const {route} = useRouter();

    const [isCollapsed, setIsCollapsed] = useState(false);
    const [activePage, setActivePage] = useState('/');
    const [isLoading, setIsLoading] = useState(true);

    
  const goToHomePage = () => {
    if (router.pathname!=="/")
    {
      router.push({
        pathname: "/"
      }, undefined, {scroll: false})
    }

    else {
      window.location.reload()
    }
  }

    const handleToggle = () => {
        setIsCollapsed(!isCollapsed);
        if (!isCollapsed) {
            let isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
            let rootElement = document.getElementsByTagName("html")[0] as HTMLElement;

            if (isMobile && rootElement && window.innerHeight !== 280 && window.innerWidth !== 653) {
                rootElement.style.overflowY = "hidden";
                rootElement.style.position = "fixed";
                rootElement.style.height = "100%";
                rootElement.style.width = "100%";

                // Enable scrolling within the collapsed menu
                let navItemsWrapper = document.querySelector(`.${styles['nav-items-wrapper']}`) as HTMLElement;
                if (navItemsWrapper) {
                    navItemsWrapper.style.overflowY = "auto";

                    if (window.innerHeight > window.innerWidth) {
                        navItemsWrapper.style.maxHeight = "80vh"; // Portrait mode
                    } else {
                        navItemsWrapper.style.maxHeight = "60vh"; // Landscape mode
                    }

                    navItemsWrapper.style.padding = "0 50vw";
                }
            } else {
                // Reset scrolling when navbar is not collapsed
                let navItemsWrapper = document.querySelector(`.${styles['nav-items-wrapper']}`) as HTMLElement;
                if (navItemsWrapper) {
                    navItemsWrapper.style.overflowY = "visible";
                    navItemsWrapper.style.maxHeight = "none";
                    navItemsWrapper.style.padding = "0";
                }
            }
        } else {
            let rootElement = document.getElementsByTagName("html")[0] as HTMLElement;

            if (rootElement) {
                rootElement.style.overflowY = "visible";
                rootElement.style.position = "static";
                rootElement.style.height = "auto";

                // Reset scrolling within the collapsed menu
                let navItemsWrapper = document.querySelector(`.${styles['nav-items-wrapper']}`) as HTMLElement;
                if (navItemsWrapper) {
                    navItemsWrapper.style.overflowY = "visible";
                    navItemsWrapper.style.maxHeight = "none";
                    navItemsWrapper.style.paddingRight = "0";
                }
            }
        }
    };

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const path = window.location.pathname;
            setActivePage(path ? path : '/');
            setIsLoading(false);
        }
    }, []);

    const handleLinkClick = (page: string) => {
        setActivePage(page);
        if (typeof window !== 'undefined') {
            localStorage.setItem('activePage', page);
        }
    };

    if (isLoading) {
        return <div></div>; // Render a loading state while determining the active page
    }

    return (
        <>
            {isCollapsed && <div className={styles['overlay']}></div>}
            <Navbar className={styles['mainDiv']} expand="lg" navbar-light>
                <div className={styles['defaultLeftDiv']}>
                    <div className={styles['image']}>
                        <Image
                            className={styles['skyitLogo']}
                            src={logo}
                            alt="SkyIT"
                            onClick={()=>{goToHomePage()
                        }}
                        />
                        
                    </div>
                </div>
                <div className={styles["defaultRightDiv"]}>
                    <Navbar.Toggle
                        as={isCollapsed ? FaTimes : FaBars} // Use FaBars component from react-icons
                        className={styles['toggle-icon']}
                        onClick={handleToggle}
                    />
                    <Navbar.Collapse id="basic-navbar-nav"
                                     className={`${styles['nav-items-wrapper']} ${isCollapsed ? 'show' : ''}`}>
                        <div className={styles['defaultRightDiv']}>
                            <Nav className="ms-auto">
                                <Nav.Link
                                    style={{color: "white"}}
                                    className={`${styles['nav-link']} ${activePage === '/' ? styles['active'] : ''}`}
                                    href="/"
                                    onClick={() => handleLinkClick('/')}
                                >
                                    Home
                                </Nav.Link>
                                <Nav.Link
                                    style={{color: "white"}}
                                    className={`${styles['nav-link']} ${activePage.startsWith('/sustainability') ? styles['active'] : ''}`}
                                    href="/sustainability"
                                    onClick={() => handleLinkClick('/sustainability')}
                                >
                                    Sustainability
                                </Nav.Link>
                                <Nav.Link
                                    style={{color: "white"}}
                                    className={`${styles['nav-link']} ${activePage === '/leadership' ? styles['active'] : ''}`}
                                    href="/leadership"
                                    onClick={() => handleLinkClick('/leadership')}
                                >
                                    Leadership
                                </Nav.Link>
                                <Nav.Link
                                    style={{color: "white"}}
                                    className={`${styles['nav-link']} ${activePage === '/services' ? styles['active'] : ''}`}
                                    href="/services"
                                    onClick={() => handleLinkClick('/services')}
                                >
                                    Services
                                </Nav.Link>
                                <Nav.Link
                                    style={{color: "white"}}
                                    className={`${styles['nav-link']} ${activePage === '/community' ? styles['active'] : ''}`}
                                    href="/community"
                                    onClick={() => handleLinkClick('/community')}
                                >
                                    Community
                                </Nav.Link>

                                <Nav.Link
                                    style={{color: "white"}}
                                    className={`${styles['nav-link']} ${activePage === '/careers' ? styles['active'] : ''}`}
                                    href="/careers"
                                    onClick={() => handleLinkClick('/careers')}
                                >
                                    Careers
                                </Nav.Link>
                                <Nav.Link
                                    style={{color: "white"}}
                                    className={`${styles['nav-link']} ${activePage === '/contact-us' ? styles['active'] : ''}`}
                                    href="/contact-us"
                                    onClick={() => handleLinkClick('/contact-us')}
                                >
                                    Contact Us
                                </Nav.Link>
                            </Nav>
                        </div>
                    </Navbar.Collapse>
                </div>
            </Navbar>
            <style jsx global>{`
              .${styles['nav-items-wrapper']}::-webkit-scrollbar {
                width: 0.5rem;
                background-color: transparent;
              }

              .${styles['nav-items-wrapper']}::-webkit-scrollbar-thumb {
                background-color: transparent;
              }
            `}</style>
        </>
    );
};

export default Navigation;