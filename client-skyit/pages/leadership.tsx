import React from 'react';
import type { NextPage } from "next";
import Head from "next/head";
import styles from '../components/leadership/Leadership.module.css';
import Figure from '../components/leadership/Figure';
import LeadershipCard from "../components/leadership/LeadershipCard";
import Binary from "../public/assets/Binary_001.png";
import Aurora from "../public/assets/Aurora.png";
import Ellipse from "../public/assets/Ellipse.png";
import GridText from "../public/assets/GridText.png";
import Banner from "../components/shared/nav/Navigation_v2";
import Footer from "../components/shared/footer/Footer";
import Binary from "../public/assets/Binary_001.png"
import Aurora from "../public/assets/Aurora.png"
import Ellipse from "../public/assets/Ellipse.png"
import GridText from "../public/assets/GridText.png"
import Nav from "../components/shared/nav/Navigation_v2"
import Navigation from '../components/shared/nav/Navigation_v2-homepage';

const LeadershipProp = {
  image1: Binary,
  image2: Ellipse,
  image3: GridText,
  image4: Aurora,
  title: "ABOUT SKYIT LEADERSHIP",
  text: "We nurture inner leaders and cultivate an ego-free leadership culture where everyone's voice is valued equally. Our collaborative innovative, and motivational approach empowers our team to solve problems with creativity and passion, guided by a solution-oriented mindset. We believe in mentoring and developing our team members to lead toward a brighter and more sustainable future for our beautiful planet.",
};

const Leadership: React.FC = () => {
  const people = Array(6).fill({
    imageUrl: 'https://images.pexels.com/photos/130574/pexels-photo-130574.jpeg?auto=compress&cs=tinysrgb&w=250&h=250&dpr=1',
    altText: 'Free Stock Image of Flower',
    name: 'Person name',
    description: 'Person Job or Description',
  });

  return (
    <>
      <Head>
        <title>Leadership</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>
        <div style={{ backgroundColor: "black" }}>
        <Banner {...Banner} />
          {/*upper-half part of leadership page*/}
      <div className={styles["leadership-top"]} style={{color: "#FFFFFF"}}>
        <div className={styles.container}>
        <Navigation />
        <Nav/>
          {/*top part of leadership page*/}
          <LeadershipCard {...LeadershipProp} />
          </div>
          {/*lower-half part of leadership page*/}
      <div className={styles["leadership-bottom"]} style={{color: "#FFFFFF"}}>
      <div className={styles.container}>

          <h1 className={`${styles.textCenter} ${styles.text}`}>Leadership Team</h1>
          <h2 className={`${styles.textCenter} ${styles.text}`}>Professional leaders provide reliable and innovating solutions</h2>
          <div className={styles.row}>
          {people.map((person, index) => (
            <Figure key={index} {...person} />
          ))}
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
          </div>*/}
          <Footer/>
        </div>
        </div>
    </>
  );
};

export default Leadership;
