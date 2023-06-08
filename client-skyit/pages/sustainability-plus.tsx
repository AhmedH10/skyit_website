import React from 'react';
import type { NextPage } from "next";
import Head from "next/head";
import SusPlusBanner from "../components/sustainability/sus-plus-banner";
import styles from "../components/sustainability/sus-plus.module.css";
import planet from "../public/assets/planet.png";
import Footer from "../components/shared/footer/Footer";

const BackgroundProp = {
  image: planet,
  title: "Sustainability +",
  text: "The focus areas of our responsibility framework  go hand in hand with the vision and purpose of our leadership.",
};

const SustainabilityPlus: NextPage = () => {
  return (
  <>
    <Head>
      <title>Sustainability Plus</title>
      <link rel="icon" href="/favicon.ico" />
      <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Inter"/>
    </Head>
    <div>
      <SusPlusBanner {...BackgroundProp}/>
    </div>
  </>
  );
};

export default SustainabilityPlus;
