import React from 'react';
import type { NextPage } from "next";
import Head from "next/head";
import styles from '../components/leadership/Leadership.module.css';
import Figure from '../components/leadership/Figure';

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
      <div style={{color: "#FFFFFF"}}>
      <div className={[styles.container]}>
          <h1 className={`${styles.textCenter} ${styles.text}`}>Leadership Team</h1>
          <h2 className={`${styles.textCenter} ${styles.text}`}>Professional leaders provide reliable and innovating solutions</h2>
          <div className={styles.row}>
          {people.map((person, index) => (
            <Figure key={index} {...person} />
          ))}
          </div>
          <div className={styles.footerRow}>
          <img className={styles.logo} src="https://www.gbcsgroup.com/_next/static/media/gbcs_trspt.fe722cfe.png?imwidth=128" alt="Owner Company" />
          <footer className={styles.containerFluid}>
          <nav className={`${styles.nav} ${styles.justifyContentEnd}`}>
            <a className={`${styles.navItem} ${styles.navLink}`} href="#">Home</a>
            <a className={`${styles.navItem} ${styles.navLink}`} href="#">Leadership</a>
            <a className={`${styles.navItem} ${styles.navLink}`} href="#">Services</a>
            <a className={`${styles.navItem} ${styles.navLink}`} href="#">Careers</a>
            <a className={`${styles.navItem} ${styles.navLink}`} href="#">Contact</a>
          </nav>
          </footer>
          </div>
          <div className={styles.brand}>
            <h5 className={styles.navbarBrand}>SkyIT is a Proud Subsidiary of GBCS Group Ltd.</h5>
            <h6 className={styles.navbarBrand}>&copy; SkyIT 2023 - Powered by GBCS Group LTD.</h6>
          </div>
        </div>
        </div>
    </>
  );
};

export default Leadership;
