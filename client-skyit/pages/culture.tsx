import type { NextPage } from "next";
import Head from "next/head";
import Banner from "../components/imageCard/banner/Banner";
import BannerImage from "../public/assets/culture-banner-image.png";
import BannerShape from "../public/assets/culture-banner-shape.png";
import MissionCard from "../components/imageCard/MissionCard";
import MissionTextbox from "../public/assets/culture-mission-textbox.png";
import MissionRobotImage from "../public/assets/culture-mission-robot-image.png";
import ValuesCard from "../components/imageCard/ValuesCard";
import ValuesImage1 from "../public/assets/culture-values-image1.png";
import ValuesImage2 from "../public/assets/culture-values-image2.png";
import ValuesImage3 from "../public/assets/culture-values-image3.png";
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

const CultureValuesCard = {
  title: "Our Values",
  description: "As a company we have a set of values to help us fulfill our goals. We love to .... Lorem ipsum dolor sit amet, consectetur adipiscing elit. Enim vel, ac tristique urna. Adipiscing aliquam, faucibus sodales leo, tellus accumsan..... if this sounds like a great fit for you, we would love for you to join the team! ",
  image1: ValuesImage1,
  value1: "Inclusivity",
  text1: "To revolutionize the fleet management industry by promoting innovation and providing creative solutions",
  image2: ValuesImage2,
  value2: "Collaboration",
  text2: "To revolutionize the fleet management industry by promoting innovation and providing creative solutions",
  image3: ValuesImage3,
  value3: "Growth",
  text3: "To revolutionize the fleet management industry by promoting innovation and providing creative solutions"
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
        <ValuesCard {...CultureValuesCard} />
        <p>CULTURE PAGE</p>
      </div>
    </>
  );
};

export default Culture;
