import React from 'react';
import type { NextPage } from "next";
import Image from "next/image";
import Head from "next/head";
import styles from '../components/leadership/Leadership.module.css';
import Figure from '../components/leadership/Figure';
import LeadershipCard from "../components/leadership/LeadershipCard";
import globe from "../public/assets/lead_globe.png";
import curve from "../public/assets/glow.png";
import rectangle from "../public/assets/rectangle.png";
import Glow from "../public/assets/Glow.png";
import Banner from "../components/shared/nav/Navigation_v2";
import Footer from "../components/shared/footer/Footer";

const TopProp = {
  image1: globe,
  image2: rectangle,
  image3: curve,
  title: "About SkyIT Leadership",
  text: "We nurture inner leaders, foster ego-free culture, mentor, and develop team for sustainable future.",
};

const Leadership: NextPage = () => {
  const people = [{
    imageUrl: "https://www.linkpicture.com/q/Ellipse-25_1.png",
    altText: "Free Stock Image of Flower",
    name: "Shahab Seyedi",
    description: "Executive Director(SkyIT Ltd)",
  },
  {
    imageUrl: "https://www.linkpicture.com/q/Ellipse-16_2.png",
    altText: "Free Stock Image of Flower",
    name: "Hiba Badran",
    description: "President and CEO",
  },
  {
    imageUrl: "https://www.linkpicture.com/q/Ellipse-17_1.png",
    altText: "Free Stock Image of Flower",
    name: "Lydia Pelchat",
    description: "Vice President of Fleet Operations",
  },
  {
    imageUrl: "https://www.linkpicture.com/q/Ellipse-18_1.png",
    altText: "Free Stock Image of Flower",
    name: "Kai Badran",
    description: "Aukai FleetGuru",
  },
  {
    imageUrl: "https://www.linkpicture.com/q/Ellipse-19_1.png",
    altText: "Free Stock Image of Flower",
    name: "Loka Badran",
    description: "Lokomotive FleetGuru",
  },
  {
    imageUrl: "https://www.linkpicture.com/q/Ellipse-20_1.png",
    altText: "Free Stock Image of Flower",
    name: "Ori Badran",
    description: "Orion FleetGuru",
  }];

  return (
    <>
      <Head>
        <title>Leadership</title>
        <link rel="icon" href="/favicon.ico" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Inter"/>
      </Head>
      <div className={styles.body}>
        <Banner {...Banner} />
        {/*upper-half part of leadership page*/}
        <div className={styles.topContainer}>
          <LeadershipCard {...TopProp} />
        </div>


        {/*lower-half part of leadership page*/}
        {/*
        <div className={styles["leadership-bottom"]} style={{color: "#FFFFFF"}}>
          <div className={styles.bottomContainer}>*/}
            <h1 className={`${styles.textCenter}`}>Meet the Team</h1>
            {/*<h2 className={`${styles.textCenter} ${styles.text}`}>Professional leaders providing reliable innovating solutions</h2>*/}
            <div className={styles.row}>
              {people.map((person, index) => (
              <Figure key={index} {...person}
              isImgLeft={index % 2 === 0} />
              ))}
            </div>
            <div className={styles["background-img"]}>
              <Image className={styles["image5"]} alt="Glow" src={Glow} />
            </div>
            {/*<div className={styles.footerRow}>
            <img className={styles.logo} src="https://www.gbcsgroup.com/_next/static/media/gbcs_trspt.fe722cfe.png?imwidth=128" alt="Owner Company" />
            <footer className={styles.containerFluid}>
            <nav className={`${styles.nav} ${styles.justifyContentEnd}`}>
            <a className={`${styles.navItem} ${styles.navLink}`} href="/">Home</a>
            <a className={`${styles.navItem} ${styles.navLink}`} href="/leadership">Leadership</a>
            <a className={`${styles.navItem} ${styles.navLink}`} href="/services">Services</a>
            <a className={`${styles.navItem} ${styles.navLink}`} href="/careers">Careers</a>
            <a className={`${styles.navItem} ${styles.navLink}`} href="/contact-us">Contact</a>
            </nav>
            </footer>
            </div>
            <div className={styles.brand}>
            <h5 className={styles.navbarBrand}>SkyIT is a Proud Subsidiary of GBCS Group Ltd.</h5>
            <h6 className={styles.navbarBrand}>&copy; SkyIT 2023 - Powered by GBCS Group LTD.</h6>
              </div>
          </div>
        </div>
        */}
        <div className={styles['footer']}>
          <Footer />
        </div>
      </div>
    </>
  );
};

export default Leadership;
