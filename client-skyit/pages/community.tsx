import type { NextPage } from "next";
import Head from "next/head";
import React, {useState} from "react";
import Navigation_v2 from '../components/shared/nav/Navigation_v2';
import Image from 'next/image';
import CommunityCard from "../components/imageCard/CommunityCard";
import Binary from "../public/assets/Binary_Ring.png";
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

const Community: NextPage=()=>{

  const LeadershipProp = {
    image1: Binary,
    image2: Eclipse,
    image3:"",
    image4:"",
    title: "Our Community",
    text: "Empowered Futures is our Charity organization under the umbrella of GBCS Group. The mission of Empowered Futures is to empower young adults through 1 on 1 mentorship and build confident, resilient, and emotionally intelligent leaders. Join us in supporting this vital cause, fighting against depression, and making a positive impact on the world. Together, let's empower future generations. Learn how you can help enrich their lives today.",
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
          
      <div style={{backgroundColor: "black"}}>
        <CommunityCard {...LeadershipProp}></CommunityCard>
        <EmpowerCard {...cardOneProps}></EmpowerCard>
        <CarouselC {...cardTwoProps}></CarouselC>
        <InfoCard {...cardThreeProps}></InfoCard>
        <Footer />
      </div>
      </>
  )
}

export default Community;