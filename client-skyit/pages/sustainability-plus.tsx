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
  text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
}

const coreProp = {
  title: "Core",
  text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
}

const missionProp = {
  title: "Mission",
  text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit."
}

const SustainabilityPlus: NextPage = () => {

  const router = useRouter();

  return (
    <>
      <Head>
        <title>Sustainability</title>
        <meta name="description" content="Desc goes here" />
        <link rel="icon" href="/favicon.ico" />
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
              <Box {...coreProp} />
            </div>
          </div>
          <div className={style["mission-div"]}>
            <Box {...missionProp} />
          </div>
          <div className={style["asteroid-div"]}>
            <Image alt="image" src={asteroid} />
          </div>
        </div>

        {/*bottom section*/}
        <div className={style["arrow-container"]}>
          <div className={style["arrow-div"]}>
            <button className={style["image-button"]} onClick={() => router.push("/sustainability")}>
              <Image src={arrow} alt="Button Image" style={{backgroundColor: "transparent"}}/>
            </button>
          </div>
          <div className={style["page2-text"]}>
            <div className={style["centered-wrapper"]}>
              <p style={{color: "#CEE8FF"}}>Page 2</p>
            </div>
          </div>
        </div>

        <Footer />

      </div>
    </>
  );
};

export default SustainabilityPlus;
