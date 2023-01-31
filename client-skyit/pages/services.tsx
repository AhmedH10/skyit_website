import type { NextPage } from "next";
import Head from "next/head";
import styles from "../components/imageCard/imageCard.module.scss";
import BannerServices from "../components/imageCard/BannerServices";
import BackgroundImage from "../public/assets/sust-counter.jpg";
import CardImage from "../public/assets/consulting_services.png";
const ServicesBanner = {
    backgroundImage:BackgroundImage,
    cardImage:CardImage,
    title: "Airline and Aerospace Services",
    text: "Here at the Global Business Consulting Services Group, we offer .... Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean nulla donec in mauris maecenas at. Faucibus mattis orci, senectus dictum."

  };
const Services: NextPage = () => {
return (
<>
    <Head>
        <title>Services</title>
        <meta name="description" content="Desc goes here" />
        <link rel="icon" href="/favicon.ico" />
    </Head>

    <div className={styles["culture-background"]}>
    <BannerServices {...ServicesBanner} />
      
       </div>
</>
);
};

export default Services;