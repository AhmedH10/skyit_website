import React from 'react';
import type { NextPage } from "next";
import Image from "next/image";
import Head from "next/head";
import styles from '../components/leadership/Leadership.module.css';
import Figure from '../components/leadership/Figure';
import planes from "../public/assets/airshow.png";
import rectangle from "../public/assets/rectangle.png";
import glow from "../public/assets/glow.png";
import glow_back from "../public/assets/glow1.png";
import glow_rep from "../public/assets/glow2.png";
import reverseGlow from "../public/assets/reverse_glow.png";
import Navigation_v2 from "../components/shared/nav/Navigation_v2";
import Footer from "../components/shared/footer/Footer";

const Leadership: NextPage = () => {
  const people = [{
    imageUrl: "https://www.linkpicture.com/q/Group-524.png",
    altText: "CEO Hiba Badran Photo",
    name: "Hiba Badran",
    description: "Chairwoman",
  },
  {
    imageUrl: "https://www.linkpicture.com/q/Group-523_2.png",
    altText: "Shahab's Photo",
    name: "Shahab Seyedi",
    description: "Executive Director",
  },
  {
    imageUrl: "https://www.linkpicture.com/q/Group-521_1.png",
    altText: "Vice President Lydia Pelchat Photo",
    name: "Lydia Pelchat",
    description: "Vice President of Fleet Operations",
  },
  {
    imageUrl: "https://www.linkpicture.com/q/Group-522_1.png",
    altText: "Kai Badran Photo",
    name: "Kai Badran",
    description: "Aukai FleetGuru",
  },
  {
    imageUrl: "https://www.linkpicture.com/q/Group-525.png",
    altText: "Loka Badran Photo",
    name: "Loka Badran",
    description: "Lokomotive FleetGuru",
  },
  {
    imageUrl: "https://www.linkpicture.com/q/Group-526.png",
    altText: "Ori Badran Photo",
    name: "Ori Badran",
    description: "Orion FleetGuru",
  }];

  return (
    <>
      <Head>
        <title>Leadership</title>
        <link rel="icon" href="/favicon.ico" />
        <link rel="preconnect" href="https://rsms.me/"/>
        <link rel="stylesheet" href="https://rsms.me/inter/inter.css"/>
      </Head>
      <div className={styles.body}>
        <div className={styles.nav}>
          <Navigation_v2/>
        </div>
        {/*upper-half part of leadership page*/}
        <div className={styles["top-container"]}>
          <div className={styles["plane-div"]}>
            <Image alt="image" src={planes}></Image>
          </div>
          <div className={styles["info-div"]}>
            <h1 className={styles["title"]}>
              About SkyIT Leadership
            </h1>
            <p className={styles["text"]}>
              We nurture inner leaders, foster ego-free culture, mentor, and develop team for sustainable future.
            </p>
          </div>
          <div className={styles["curve1"]} style={{marginTop: "-50%"}}>
            <Image sizes="100vw" alt="image" src={glow_rep} />
          </div>
        </div>

        {/*lower-half part of leadership page*/}
        <div className={styles['lowerHalf']} style={{marginTop: "-45%"}}>
          <h1 className={styles.textCenter}>Meet the Team</h1>
            <div className={styles["curve2"]} style={{marginTop: "-30%"}}>
              <Image sizes="100vw" alt="image" src={glow_back} />
            </div>
            <div className={styles.row} style={{marginTop: '-50%'}}>
              {people.map((person, index) => (
              <Figure key={index} {...person} />))}
            </div>
            <div className={styles["curve3"]} style={{marginTop: '-20%', marginBottom: '-35%'}}>
              <Image sizes='100vw' alt="A Glowing Image" src={glow} />
            </div>
        </div>
        <div className={styles['footer']}>
          <Footer />
        </div>
      </div>
    </>
  );
};

export default Leadership;