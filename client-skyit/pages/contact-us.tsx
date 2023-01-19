import type { NextPage } from "next";
import Head from "next/head";

import ContactBanner from "../components/contact/contact-banner";
import ContactForm from "../components/contact/contact-form";
import Footer from "../components/shared/footer/Footer";

const Contact: NextPage = () => {
  return (
    <>
      <Head>
        <title>Contact-us</title>
        <meta name="description" content="Desc goes here" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <p>CONTACT-US PAGE</p>
      <ContactBanner />
      <ContactForm />
      {/* <div
        style={{
          backgroundColor: "#dadada",
        }}
      >
        <ContactForm />
        <Footer />
      </div> */}
    </>
  );
};

export default Contact;
