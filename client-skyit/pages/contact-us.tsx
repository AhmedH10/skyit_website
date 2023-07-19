import type { NextPage } from "next";
import Head from "next/head";
import Image from "next/image"
import ContactBanner from "../components/contact/contact-banner";
import ContactForm from "../components/contact/contact-form";
import Footer from "../components/shared/footer/Footer";
import Banner from "../components/shared/banner/Banner";
import BannerBackground from "../public/assets/contact-bg.svg";
import BannerShape from "../public/assets/contact-background.png";
import BannerButton from "../public/assets/Button-V3.svg";
import styles from "../components/contact/Contact.module.scss";
import window from "../public/assets/PlaneViews.png"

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
        <div className={styles['plane-window']}>
            <Image alt="image" src={window}></Image>
        </div>
        <div className={styles['Form']}>
          <ContactForm />
        </div>
      </div>
    </>
  );
};

export default Contact;
