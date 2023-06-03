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

const Community: NextPage=()=>{

  const LeadershipProp = {
    image1: Binary,
    image2: Eclipse,
    image3:"",
    image4:"",
    title: "Our Community",
    text: "Empowered Futures is our Charity organization under the umbrella of GBCS Group. The mission of Empowered Futures is to empower young adults through 1 on 1 mentorship and build confident, resilient, and emotionally intelligent leaders. Join us in supporting this vital cause, fighting against depression, and making a positive impact on the world. Together, let's empower future generations. Learn how you can help enrich their lives today.",
  };

  return(
      <>
      <Head>
        <title>Communities</title>
        <meta name="description" content="Desc goes here" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
          
      <div style={{backgroundColor: "black"}}>
        <CommunityCard {...LeadershipProp}></CommunityCard>
        <Footer />
      </div>
      </>
  )
}

export default Community;