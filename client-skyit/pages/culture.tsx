import type { NextPage } from "next";
import Head from "next/head";
import { Card } from "react-bootstrap";
import Banner from "../components/shared/banner/Banner";
import BannerImage from "../public/assets/culture-banner-image.png";
import BannerShape from "../public/assets/culture-banner-shape.png";
import BannerButton from "../public/assets/start-here-blue-button.png";
import MissionCard from "../components/imageCard/MissionCard";
import MissionRobotImage from "../public/assets/culture-mission-robot-image.png";
import ValuesCard from "../components/imageCard/ValuesCard";
import ValuesImage1 from "../public/assets/culture-values-image1.png";
import ValuesImage2 from "../public/assets/culture-values-image2.png";
import ValuesImage3 from "../public/assets/culture-values-image3.png";
import MeetTheTeamCard from "../components/imageCard/MeetTheTeamCard";
import TeamImage1 from "../public/assets/culture-team-image1.png";
import TeamImage2 from "../public/assets/culture-team-image2.png";
import TeamImage3 from "../public/assets/culture-team-image3.png";
import TeamImage4 from "../public/assets/culture-team-image4.png";
import TeamImage5 from "../public/assets/culture-team-image5.png";
import TeamImage6 from "../public/assets/culture-team-image6.png";
import TeamImage7 from "../public/assets/culture-team-image7.png";
import TeamImage8 from "../public/assets/culture-team-image8.png";
import Footer from "../components/shared/footer/Footer"
import styles from "../components/imageCard/imageCard.module.scss";

const CultureBanner = {
  background: BannerImage,
  shape: BannerShape,
  title: "Our Culture",
  text: "Here at the Global Business Consulting Services Group, we offer .... Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean nulla donec in mauris maecenas at. Faucibus mattis orci, senectus dictum.",
  button: BannerButton
};

const CultureMissionCard = {
  image: MissionRobotImage,
  title: "OUR MISSION",
  text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Etiam eu turpis molestie, dictum est a, mattis tellus. Sed dignissim, metus nec fringilla accumsan, risus sem sollicitudin lacus, ut interdum tellus elit sed risus. Maecenas eget condimentum velit, sit amet feugiat lectus. Class aptent taciti sociosqu ad litora torquent per conubia nostra, per inceptos himenaeos. Praesent auctor purus luctus enim egestas, ac scelerisque ante pulvinar. Donec ut rhoncus ex. Suspendisse ac rhoncus nisl, eu tempor urna. Curabitur vel bibendum lorem. Morbi convallis convallis diam sit amet lacinia. Aliquam in elementum tellus.",
};

const CultureValuesCard = {
  title: "OUR VALUES",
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

const CultureMeetTheTeamCard = {
  title: "MEET THE TEAM!",
  image1: TeamImage1,
  text1: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas.",
  image2: TeamImage2,
  text2: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas.",
  image3: TeamImage3,
  text3: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas.",
  image4: TeamImage4,
  text4: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas.",
  image5: TeamImage5,
  text5: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas.",
  image6: TeamImage6,
  text6: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas.",
  image7: TeamImage7,
  text7: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas.",
  image8: TeamImage8,
  text8: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas."
}

const Culture: NextPage = () => {
  return (
    <>
      <Head>
        <title>Culture</title>
        <meta name="description" content="Desc goes here" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div className={styles["culture-background"]}>
        <div style={{color: "#FFFFFF"}}>
          <Banner {...CultureBanner} />
        </div>
        <MissionCard {...CultureMissionCard} />
        <Card className={styles["culture-stars-background"]}>
          <ValuesCard {...CultureValuesCard} />
          <MeetTheTeamCard {...CultureMeetTheTeamCard} />
          <Footer />
        </Card>
      </div>
    </>
  );
};

export default Culture;
