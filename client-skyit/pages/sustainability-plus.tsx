import type { NextPage } from "next";
import Image from "next/image"
import Head from "next/head";
import { useRouter } from "next/router";
import style from "../components/sustainability-plus/sustainplus.module.scss";
import Banner from "../components/shared/nav/Navigation_v2";
import Footer from "../components/shared/footer/Footer";
import flower from "../public/assets/Flower.png";
import Box from "../components/sustainability-plus/BoxCard";
import arrow from "../public/assets/right-chevron-arrow.png";
// import susPlusBanner from "../public/assets/Group 412.png";
import globe from "../public/assets/stone_globe.png";
import asteroid from "../public/assets/Asteroid.png";
import BannerSustainability from "../components/sustainability-plus/BannerSustainabilityPlus";

const infoProp = {
  title: "Sustainability +",
  subtitle: "The focus areas of our responsibility framework go hand in hand with the vision and purpose of our leadership."
}

const valueProp = {
  title: "Value",
  text: "Leading aviation's sustainable transformation."
}

const coreProp = {
  title: "Core",
  text: "Innovative, outside the box, data-driven."
}

const missionProp = {
  title: "Mission",
  text: "Sustaining aviation, preserving our planet."
}

const SustainabilityPlus: NextPage = () => {

  const router = useRouter();

  return (
    <>
      <Head>
        <title>Sustainability+</title>
        <meta name="description" content="Desc goes here" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Inter"/>
      </Head>

      <div className={style["sustainplus-container"]} style={{overflow: "hidden"}}>
        <div className={style['nav']}>
          <Banner />
        </div>

        {/*top section*/}
        <div className={style["top-container"]}>
          <Image alt="image" src={globe}/>
          <div className={style["info-container"]}>
            <BannerSustainability {...infoProp} />
          </div>
        </div>

        {/*mid section*/}
        <div className={style["mid-container"]}>
          <div className={style["flower-container"]}>
            <div className={style["flower-div"]}>
              <Image alt="image" src={flower} />
            </div>
            <div className={style["right-div"]}>
              <Box {...valueProp} />
              <div className={style["core-div"]}>
                <Box {...coreProp} />
              </div>
            </div>
          </div>
          <div className={style["mission-div"]}>
            <Box {...missionProp} />
          </div>
          <div className={style["asteroid-div"]}>
            <Image alt="image" src={asteroid} />
          </div>
        </div>
        <div className={style["footer"]}>
          <Footer />
        </div>
      </div>
    </>
  );
};

export default SustainabilityPlus;
