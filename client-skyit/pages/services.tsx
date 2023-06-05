import type { NextPage } from "next";
import Head from "next/head";
import { Card } from "react-bootstrap";
import styles from "../components/imageCard/imageCard.module.scss";
import ServiceCard from "../components/imageCard/ImageCardService";
import Banner from "../components/shared/banner/Banner";
import BackgroundImage from "../public/assets/sust-counter.jpg";
import CardImage from "../public/assets/consulting_services.png";
import BannerButton from "../public/assets/Button-V2.svg";
import learnMoreButton from '../public/assets/learn-more-button.svg'
import counsultingImage from '../public/assets/HugePlane.png';
import Footer from "../components/shared/footer/Footer";
import Work1 from '../public/assets/WESTJET.png'
import Work2 from '../public/assets/SCHLUMB.png'
import Work3 from '../public/assets/ATCO.png'
import Work4 from '../public/assets/FEDNAV.png'
import Work5 from '../public/assets/FMT.png'
import WorkedCard from '../components/imageCard/ImageCardWorked';

const ServicesBanner = {
    background:BackgroundImage,
    shape:CardImage,
    title: "Airline and Aerospace Services",
    text: "Here at the Global Business Consulting Services Group, we offer .... Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean nulla donec in mauris maecenas at. Faucibus mattis orci, senectus dictum.",
    button: BannerButton
  };
  const CardTwoProps = {
    title: "Consulting",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu pellentesque viverra gravida. Rhoncus, egestas egestas et elit donec orci.",
    image: counsultingImage,
  }
  const CardPlane = {
    title: "Airline Services",
    text: "SkyIT connects pilots with trusted airlines through online application services.",
    image: counsultingImage,
  }
  const CardThreeProps = {
    title: "Who We Worked With",
    image1: Work1,
    image2: Work2,
    image3: Work3,
    image4:Work4,
    image5:Work5
    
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
    <div style={{color: "#FFFFFF"}}>
    <Banner {...ServicesBanner} />
    </div>
    <ServiceCard {...CardPlane} />
    {/* <ServiceCard {...CardTwoProps} />
    <ServiceCard {...CardTwoProps} /> */}
    <Card className={styles["servicesStars"]}>
    <WorkedCard {...CardThreeProps} />
    </Card>
    <Footer/>
    </div>

</>
);
};

export default Services;