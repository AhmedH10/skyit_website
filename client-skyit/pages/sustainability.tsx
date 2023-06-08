import type { NextPage } from "next";
import Head from "next/head";
import styles from "../components/imageCard/ImageCard.module.scss";
import Banner from "../components/shared/banner/Banner-new";
import BackgroundImage from "../public/assets/blue-star.png";
import Footer from "../components/shared/footer/Footer";


const SusBanner = {
    background:BackgroundImage,
    title: "Sustainability",
    subtitle:"",
    text: "Culture and people was found to resonate deepest within the organization, and it is an area we have made solid progress but aspire to do even more.",
  };
  
  
  
const Sustainability: NextPage = () => {
return (
<>
    <Head>
        <title>Services</title>
        <meta name="description" content="Desc goes here" />
        <link rel="icon" href="/favicon.ico" />
    </Head>

    <div className={styles["services-background"]}>
    <div style={{color: "#FFFFFF"}}>
    {/* <Banner {...SusBanner} /> */}
    </div>
    <Footer/>
    </div>

</>
);
};

export default Sustainability;