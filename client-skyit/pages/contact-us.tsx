import type { NextPage } from "next";
import Head from "next/head";

import ContactBanner from "../components/contact/contact-banner";
import ContactForm from "../components/contact/contact-form";
import Footer from "../components/shared/footer/Footer";
import Banner from "../components/shared/banner/Banner";
import BannerBackground from "../public/assets/contact-bg.svg";
import BannerShape from "../public/assets/contact-background.png";
import BannerButton from "../public/assets/Button-V3.svg";
import styles from "../components/contact/Contact.module.scss";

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
        <meta name="description" content="contact information page" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div className={styles['wholeDivBackground']}>
      <ContactBanner />
          <div className = {styles['backgroundImage']}>
            <div className={styles['Form']}>
              <ContactForm />
            </div>
          </div>
      </div>
    </>
  );
};

export default Contact;
