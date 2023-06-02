import type { NextPage } from "next";
import Head from "next/head";
import SusBanner from "../components/sustainability/sus-banner";
import ContactForm from "../components/contact/contact-form";
import Footer from "../components/shared/footer/Footer";
import Banner from "../components/shared/banner/Banner";
import BannerBackground from "../public/assets/contact-banner.png";
import BannerShape from "../public/assets/contact-background.png";
import BannerButton from "../public/assets/Button-V3.svg";



const Sustainability: NextPage = () => {
  return (
    <>
      <Head>
        <title>Sustainability</title>
        <meta name="description" content="Desc goes here" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div style={{ backgroundColor: "black", color: "#EEEEEE", height: "100vh", width: "100vw", position: "fixed", top: 0, left: 0 }}>
        <SusBanner/>
        
      </div>
      
    </>
  );
};

export default Sustainability;
