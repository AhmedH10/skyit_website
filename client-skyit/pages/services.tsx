import type { NextPage } from "next";
import Head from "next/head";
import { Card } from "react-bootstrap";
import styles from "../components/imageCard/ImageCard.module.scss";
import Banner from "../components/shared/banner/ServiceBanner";
import ServiceCard from "../components/imageCard/ImageCardService";
import SatelliteCard from "../components/imageCard/ImageCardSatellite";
import SateCard from "../components/imageCard/ImageCardSate";
import BackgroundImage from "../public/assets/pilot.png";
import counsultingImage from "../public/assets/HugePlane.png";
import satellite1 from "../public/assets/satellite.png";
import satellite2 from "../public/assets/satellite2.png";
import glow from "../public/assets/glow-service.png";
import Footer from "../components/shared/footer/Footer";
import Work1 from "../public/assets/westj.png";
import Work2 from "../public/assets/schlum.png";
import Work3 from "../public/assets/acto.png";
import Work4 from "../public/assets/fed.png";
import Work5 from "../public/assets/fmtt.png";
import WorkedCard from "../components/imageCard/ImageCardWorked";
import Image from "next/image";
import Navigation from "../components/shared/nav/Navigation_v2";

const ServicesBanner = {
  background: BackgroundImage,
  shape: "",
  title: "Services",
  subtitle: "Fleet Management Consulting",
  text: "SkyIT offers innovative aviation services for Greenhouse Gas Management of fleet using machine learning.",
  button: "",
};
const CardPlane = {
  title: "Airline Services",
  text: "SkyIT connects pilots with trusted airlines through online application services.",
  image: counsultingImage,
};

const Satellite1 = {
  title: "IT Services ",
  text: "Fleet Services utilize Clean Technologies for asset management and emissions reduction while streaming your operations.",
  image: satellite1,
};

const Satellite2 = {
  title: "Flight School Services ",
  text: "SkyIT applies industry standard training to our Flight Schools.",
  image: satellite2,
};

const Glow = {
  title: "",
  text: "",
  image: glow,
};

const CardThreeProps = {
  title: "Who We Worked With",
  image1: Work1,
  image2: Work2,
  image3: Work3,
  image4: Work4,
  image5: Work5,
};

const Services: NextPage = () => {
  return (
    <>
      <Head>
        <title>Services</title>
        <meta name="description" content="Desc goes here" />
        <link rel="icon" href="/favicon.ico" />
        <link
          href="https://fonts.googleapis.com/css?family=Inter"
          rel="stylesheet"
        />
      </Head>
      <div
        style={{ color: "#FFFFFF", background: "black", overflow: "hidden" }}
      >
        <div className={styles['nav']}>
          <Navigation/>
        </div>

        <div className={styles["services-background"]}>
          <Banner {...ServicesBanner} />
          <div className={styles["services-airs"]}>
          <ServiceCard {...CardPlane} />
          <SatelliteCard {...Satellite2} />
          <SateCard {...Satellite1} />
          </div>

          <div className={styles["glow-container"]}>
            <div className={styles["glow-image"]}>
              <Image alt="glow" src={glow} />
            </div>
          </div>
          <Card className={styles["servicesStars"]}>
            <WorkedCard {...CardThreeProps} />
          </Card>
          <Footer />
        </div>
      </div>
    </>
  );
};

export default Services;
