import {Card} from "react-bootstrap";
import type { NextPage } from "next";
import Head from "next/head";
import Banner from "../components/shared/banner/Banner-new";
import BackgroundImage from "../public/assets/blue-star.png";
import Footer from "../components/shared/footer/Footer";
import ImageLeft from "../public/assets/sus_left.png";
import Image from "next/image";
import RightCard from "../components/sustainability/RightCard";

const SusBanner = {
  background:BackgroundImage,
  title: "Sustainability",
  text: "Culture and people was found to resonate deepest within the organization, and it is an area we have made solid progress but aspire to do even more.",
};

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

        <div style={{color: "#FFFFFF"}}>
          <Banner {...SusBanner} />
        </div>

        <div className="mid-container" style={{
            position: "relative",
            display: "grid", 
            gridTemplateColumns: "1fr 1fr",
            marginTop: "12%",
          }}>
          <div className="left" style={{
              position: "relative",
              width: "100%",
              height: "100%"
            }}>
             <Image alt="image" src={ImageLeft} layout="fill" objectFit="cover"/>
          </div>
          <div className="right" style={{
              position: "relative",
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
