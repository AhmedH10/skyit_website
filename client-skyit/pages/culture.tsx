import type { NextPage } from "next";
import Head from "next/head";
import Banner from "../components/imageCard/banner/Banner";
import BannerImage from "../public/assets/culture-banner-image.png";
import BannerShape from "../public/assets/culture-banner-shape.png";
import MissionCard from "../components/imageCard/MissionCard";
import MissionTextbox from "../public/assets/culture-mission-textbox.png";
import MissionRobotImage from "../public/assets/culture-mission-robot-image.png";
import styles from "../components/imageCard/imageCard.module.scss";

const CultureBanner = {
  background: BannerImage,
  shape: BannerShape,
  title: "Our Culture",
  text: "Here at the Global Business Consulting Services Group, we offer .... Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean nulla donec in mauris maecenas at. Faucibus mattis orci, senectus dictum.",
};

const CultureMissionCard = {
  textBox: MissionTextbox,
  image: MissionRobotImage,
  title: "Our Mission",
  text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus elit sed risus. Maecenas eget condimentum velit, sit amet feugiat lectus. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Praesent auctor purus luctus enim egestas, ac scelerisque ante pulvinar. Donec ut rhoncus ex. Suspendisse ac rhoncus nisl, eu tempor urna. Curabitur vel bibendum lorem. Morbi convallis convallis diam sit amet lacinia. Aliquam in elementum tellus.",
};

const Culture: NextPage = () => {
  return (
    <>
      <Head>
        <title>Culture</title>
        <meta name="description" content="Desc goes here" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div className={styles["culture-background"]}>
        <Banner {...CultureBanner} />
        <MissionCard {...CultureMissionCard} />
        <p>CULTURE PAGE</p>
      </div>
    </>
  );
};

export default Culture;
