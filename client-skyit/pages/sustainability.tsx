import {Card} from "react-bootstrap";
import type { NextPage } from "next";
import Head from "next/head";
import Banner from "../components/shared/nav/Navigation_v2";
import Footer from "../components/shared/footer/Footer";
import ImageLeft from "../public/assets/sus_left.png";
import Image from "next/image";
import RightCard from "../components/sustainability/RightCard";

const environmentProp = {
  title: "Environmental Stewardship",
  text: "Emissions. Waste Manangement. Biodiversity. Climate Change."
}

const conductProp = {
  title: "Conduct & Compliance",
  text: "Security and Privacy. Anti-Corruption & Money Laundering. Supply Chain Management"
}

const healthProp = {
  title: "Health & Safety",
  text: "Occupational Health and Safety. Training and Development. Anti Piracy Measures"
}

const whyProp = {
  title: "Why SkyIT is the right solution for your fleet?",
  text: "SkyIT finds optimal practices that focuses on sustainability, and zero GHG emissions through data-driven solutions."
}

const Sustainability: NextPage = () => {
  return (
    <>
      <Head>
        <title>Sustainability</title>
        <meta name="description" content="Desc goes here" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div style={{ backgroundColor: "black" }}>
        <Banner />

        {/* put the globe div (top part) here */}

        <div className="mid-container" style={{
            position: "relative",
            display: "grid", 
            gridTemplateColumns: "1fr 1fr",
            marginTop: "10%"
          }}>
          <div className="left" style={{
              position: "relative",
              width: "100%",
              height: "100%"
            }}>
             <Image alt="image" src={ImageLeft} layout="fill" objectFit="cover"/>
          </div>
          <div className="right" style={{
              display: "flex",
              flexDirection: "column",
            }}>
            <RightCard {...environmentProp}/>
            <RightCard {...conductProp}/>
            <RightCard {...healthProp}/>
            <RightCard {...whyProp}/>
          </div>
        </div>

        {/* put the graph div (bottom part) here */}

        <Footer />
      </div>

    </>
  );
};

export default Sustainability;
