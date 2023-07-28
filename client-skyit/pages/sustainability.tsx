import {Card} from "react-bootstrap";
import { useRouter } from "next/router";
import style from "../components/sustainability/Sustainability.module.scss"
import type { NextPage } from "next";
import Head from "next/head";
import styles from "../components/imageCard/ImageCard.module.scss";
import Nav from "../components/shared/nav/Navigation_v2";
import BackgroundImage from "../public/assets/sus_image.png";
import Footer from "../components/shared/footer/Footer";
import ImageLeft from "../public/assets/sus_left.png";
// import topVine from "../public/assets/vine 8.png";
import Image from "next/image";
import RightCard from "../components/sustainability/RightCard";
import carbon from "../public/assets/CO2.png";
import arrow from "../public/assets/page1-button.png"
import TitleCard from "../components/sustainability/TitleCard";
import Planet from "../public/assets/sus_image.png";

const SusBanner = {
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

  const router = useRouter();

  return (
    <>
      <Head>
        <title>Sustainability</title>
        <meta name="description" content="Desc goes here" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Inter" />
      </Head>

      <div style={{ backgroundColor: "black", fontFamily: "Inter", overflow: "hidden"}}>
        <div className={style['nav']}>
          <Nav/>
        </div>
        <div className={style['left-part']}>
          <div className={style['planet-image']}><Image alt="image" src={Planet}/></div>
          <div className={style["arrow-container"]} style={{marginTop: '0'}}>
            <p className={style["page1-text"]}>Page 1</p>
            <div className={style["arrow-div"]} style={{padding: "15px 0px 0px 0px"}}>
              <button className={style["image-button"]} onClick={() => router.push("/sustainability-plus")} style={{ cursor: 'pointer' }}>
                <Image src={arrow} alt="Button Image" style={{backgroundColor: "transparent"}}/>
              </button>
            </div>
          </div>
          <div className={styles['title-vine']}>
              <TitleCard {...SusBanner}/>
            <div className="mid-container" style={{
              position: "relative",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              marginTop: "12%",
              overflowY: "hidden"
            }}>
            <div className={styles['left']} style={{
                position: "relative",
                width: "100%",
                height: "100%",
                overflowY: "hidden"
              }}>
              {/*<Image alt="image" src={ImageLeft} layout="fill"/>*/}
              {/* <Image alt="image" src={topVine} layout="fill" objectFit="cover"/> */}
            </div>
            <div className={style["right"]} style={{
                position: "relative",
                display: "flex",
                flexDirection: "column",
                marginRight: "0%"
              }}>
              <RightCard {...environmentProp}/>
              <RightCard {...conductProp}/>
              <RightCard {...healthProp}/>
              <RightCard {...whyProp}/>
            </div>
          </div>
        </div>
        </div>

        {/*
        <div className={style["graph-container"]}>
          <p className={style["graph-title"]}>Live Carbon Clock</p>
          <div className={style["carbon-div"]}>
            <p className={style["graph-text"]}>CO2 EMISSIONS (TONNES/SEC)</p>
            <p className={style["graph-number"]} >1,337</p>
            <p className={style["graph-text"]}>TIME UNTIL CO2 BUDGET DEPLETED</p>
            <p className={style["graph-number"]} >23&nbsp;&nbsp;10&nbsp;&nbsp;14&nbsp;&nbsp;9&nbsp;&nbsp;31&nbsp;&nbsp;7&nbsp;&nbsp;06</p>
            <p className={style["graph-text-lower"]} >Years&nbsp;Months&nbsp;Days&nbsp;&nbsp;Hrs&nbsp;&nbsp;&nbsp;Min&nbsp;&nbsp;Sec&nbsp;  &nbsp;m/s</p>
            <p className={style["graph-text"]} >CO2 BUDGET LEFT</p>
            <p className={style["graph-number"]} >1,007,415,460,066</p>
          </div>
        </div>

        <iframe
            src="https://www.mcc-berlin.net/fileadmin/data/clock/carbon_clock.htm?"
            className={style["iframe"]}
          />
        </div>
        */}

        <div className={style["graph-container"]}>
          <p className={style["graph-title"]}>Live Carbon Clock</p>
            <div className={style["iframe-bg"]}>
              <img src="https://www.linkpicture.com/q/SkyIT-Assets-3-1.png" alt="Lights Planet"/>
            </div>
            <div className ={style['iframe-wrap']}>
            <iframe
                title='Tons of CO2 emitted into the atmosphere'
                src='https://www.theworldcounts.com/embeds/counters/23?background_color=transparent&color=white&font_family=%22Inter%22&font_size=30'
                className ={style['iframe']}
            />
            </div>
          </div>
        <Footer />
      </div>

    </>
  );
};

export default Sustainability;
