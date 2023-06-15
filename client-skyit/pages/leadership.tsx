import React from 'react';
import type { NextPage } from "next";
import Image from "next/image";
import Head from "next/head";
import styles from '../components/leadership/Leadership.module.css';
import Figure from '../components/leadership/Figure';
import LeadershipCard from "../components/leadership/LeadershipCard";
import planes from "../public/assets/airshow.png";
import rectangle from "../public/assets/rectangle.png";
import glow from "../public/assets/glow.png";
import reverseGlow from "../public/assets/reverse_glow.png";
import Navigation_v2 from "../components/shared/nav/Navigation_v2";
import Footer from "../components/shared/footer/Footer";

const Leadership: NextPage = () => {
  const people = [{
    imageUrl: "https://www.linkpicture.com/q/Ellipse-16_6.png",
    altText: "CEO Hiba Badran Photo",
    name: "Hiba Badran",
    description: "President and CEO",
  },
  {
    imageUrl: "https://www.linkpicture.com/q/Ellipse-25_5.png",
    altText: "Shahab's Photo",
    name: "Shahab Seyedi",
    description: "Executive Director(SkyIT Ltd)",
  },
  {
    imageUrl: "https://www.linkpicture.com/q/Ellipse-17_4.png",
    altText: "Vice President Lydia Pelchat Photo",
    name: "Lydia Pelchat",
    description: "Vice President of Fleet Operations",
  },
  {
    imageUrl: "https://www.linkpicture.com/q/Ellipse-18_4.png",
    altText: "Kai Badran Photo",
    name: "Kai Badran",
    description: "Aukai FleetGuru",
  },
  {
    imageUrl: "https://www.linkpicture.com/q/Ellipse-19_4.png",
    altText: "Loka Badran Photo",
    name: "Loka Badran",
    description: "Lokomotive FleetGuru",
  },
  {
    imageUrl: "https://www.linkpicture.com/q/Ellipse-20_5.png",
    altText: "Ori Badran Photo",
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

      <div className={styles.body} style={{overflow: "hidden"}}>
        <div className={styles['Nav']}>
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
          <div className={styles["curve1"]}>
            <Image className={styles["glow1"]} alt="image" src={reverseGlow} />
          </div>
        </div>

        {/*lower-half part of leadership page*/}
        <div className={styles['lowerHalf']}>
          <h1 className={styles.textCenter}>Meet the Team</h1>
            <div className={styles.row}>
              {people.map((person, index) => (
              <Figure key={index} {...person} />))}
            </div>
            <div className={styles["background-img"]}>
              <Image className={styles["image5"]} alt="A Glowing Image" src={glow} />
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
