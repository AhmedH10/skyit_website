import type { NextPage } from "next";
import Head from "next/head";
import styles from "../components/imageCard/imageCard.module.scss";
import CounsultingCard from "../components/imageCard/ImageCardCounsulting";
import BannerServices from "../components/imageCard/BannerServices";
import BackgroundImage from "../public/assets/sust-counter.jpg";
import CardImage from "../public/assets/consulting_services.png";
import learnMoreButton from '../public/assets/learn-more-button.png'
import counsultingImage from '../public/assets/triangle.png';
import Footer from "../components/shared/footer/Footer";
const ServicesBanner = {
    backgroundImage:BackgroundImage,
    cardImage:CardImage,
    title: "Airline and Aerospace Services",
    text: "Here at the Global Business Consulting Services Group, we offer .... Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean nulla donec in mauris maecenas at. Faucibus mattis orci, senectus dictum."

  };
  const CardTwoProps = {
    title: "Consulting",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu pellentesque viverra gravida. Rhoncus, egestas egestas et elit donec orci.",
    buttontext: learnMoreButton,
    image: counsultingImage,
  }
  
const Services: NextPage = () => {
return (
<>
    <Head>
        <title>Services</title>
        <meta name="description" content="Desc goes here" />
        <link rel="icon" href="/favicon.ico" />
    </Head>

    <div className={styles["services-background"]}>
    <BannerServices {...ServicesBanner} />
      
    </div>
    <CounsultingCard {...CardTwoProps} />
    <CounsultingCard {...CardTwoProps} />
    <CounsultingCard {...CardTwoProps} />
    <Footer />
</>
);
};

export default Services;