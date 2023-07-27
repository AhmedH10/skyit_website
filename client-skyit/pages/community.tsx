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
import Box from "../components/community/BoxCard"
import { relative } from "path";

const Community: NextPage=()=>{

  const communityProp = {
    title: "Our Community",
    text: "Empowered Futures, GBCS Group's charity, empowers youth via 1-on-1 mentorship for resilient leaders.",
  };

  const cardOneProps = {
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
        <link rel="preconnect" href="https://rsms.me/"/>
        <link rel="stylesheet" href="https://rsms.me/inter/inter.css"/>

      </Head>
          
      <div style={{
          background: "black"
        }}>  
          <div className={styles['nav']}>
            <Banner/>
          </div>
        
        <div className={styles['bg_globe']} style={{paddingTop: '80%'}}>
        <div className={styles['bg-globe-GIF']}/> 
          <div className={styles["info-div"]}>
            <Box {...communityProp}/>
          dd</div>
          <EmpowerCard {...cardOneProps}></EmpowerCard>
          <CarouselC {...cardTwoProps}></CarouselC>
        </div>
        <InfoCard {...cardThreeProps}></InfoCard>
        <Footer />
      </div>
      </>
  )
}

export default Community;