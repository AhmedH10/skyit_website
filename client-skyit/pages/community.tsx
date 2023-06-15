import type { NextPage } from "next";
import Head from "next/head";
import React, {useState} from "react";
import Navigation_v2 from '../components/shared/nav/Navigation_v2';
import Image from 'next/image';
import Map from "../public/assets/map.png";
import Eclipse from "../public/assets/Ellipse.png";
import Footer from "../components/shared/footer/Footer";
import { Color } from "cesium";
import CarouselC from '../components/imageCard/Carousel';
import ImagesForLetterOne from '../public/assets/Hiba-Community1.jpg'
import ImagesForLetterTwo from '../public/assets/Hiba-Community2.jpg'
import astronaut from '../public/assets/astronaut.png'
import empower from '../public/assets/Empowered-title.png'
import { log } from "console";
import EmpowerCard from "../components/imageCard/EmpowerCard";
import button from "../public/assets/join-now-button.png"
import InfoCard from "../components/imageCard/InfoCard"
import Banner from "../components/shared/nav/Navigation_v2";
import styles from "../components/imageCard/ImageCard.module.scss";
import Box from "../components/sustainability-plus/BoxCard"
import { relative } from "path";

const Community: NextPage=()=>{

  const communityProp = {
    title: "Our Community",
    text: "SkyIT offers reliable, innovative aviation fleet services overcome modern challenges.",
  };

  const cardOneProps = {
    astro: astronaut,
    logo: empower,
  }

  const cardTwoProps = {
    imageOne: ImagesForLetterOne,
    imageTwo: ImagesForLetterTwo,
  }

  const cardThreeProps = {
    text: "Empowered Futures, GBCS Group charity, empowers young adults through mentorship and leadership development.",
    button: button,
  }

  return(
      <>
      <Head>
        <title>Communities</title>
        <meta name="description" content="Desc goes here" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Inter"/>

      </Head>
          
      <div style={{
          backgroundColor: "black",
        }}>
          <div className={styles['nav']}>
            <Banner/>
          </div>
        {/*top section*/}
        <div className={styles["top-container"]}>
          <div className={styles["map-div"]}>
            <Image alt="image" src={Map} objectFit="cover"/>
          </div>
          <div className={styles["info-div"]}>
            <Box {...communityProp}/>
          </div>
        </div>

        <EmpowerCard {...cardOneProps}></EmpowerCard>
        <CarouselC {...cardTwoProps}></CarouselC>
        <InfoCard {...cardThreeProps}></InfoCard>
        <Footer />
      </div>
      </>
  )
}

export default Community;