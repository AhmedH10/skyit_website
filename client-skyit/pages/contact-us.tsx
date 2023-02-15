import type { NextPage } from "next";
import Head from "next/head";

import ContactBanner from "../components/contact/contact-banner";
import ContactForm from "../components/contact/contact-form";
import Footer from "../components/shared/footer/Footer";
import Banner from "../components/shared/banner/Banner";
import BannerBackground from "../public/assets/contact-banner.jpg";
import BannerShape from "../public/assets/contact-background.png";
import BannerButton from "../public/assets/start-here-blue-button.png";

const BannerContent = {
  background: BannerBackground,
  shape: BannerShape,
  title: "It All Starts Here!",
  text: "Here at the Global Business Consult Services Group, we offer .... Lorem ipsum dolor sit amet, consectetur adipscing elit. Aenean nulla donec in mauris maecenas at. Faucibus mattis orci, senectus dictum.",
  button: BannerButton,
};

const Contact: NextPage = () => {
  return (
    <>
      <Head>
        <title>Contact-us</title>
        <meta name="description" content="Desc goes here" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div style={{ color: "#000b33" }}>
        <Banner {...BannerContent} />
      </div>
      <ContactForm />
    </>
  );
};

export default Contact;
