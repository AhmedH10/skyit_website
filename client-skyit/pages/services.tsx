import type { NextPage } from "next";
import Head from "next/head";
import { Card } from "react-bootstrap";
import {useRef, useEffect} from "react"
import hand from "../public/assets/hand.png";
import styles from "../components/imageCard/ImageCard.module.scss";
import Banner from "../components/shared/banner/ServiceBanner";
import ServiceCard from "../components/imageCard/ImageCardService";
import SatelliteCard from "../components/imageCard/ImageCardSatellite";
import SateCard from "../components/imageCard/ImageCardSate";
import OrionLogo from "../public/assets/Orion_Font.png";
import OrionDuoLogo from "../public/assets/Orion Duo.png";
import BackgroundImage from "../public/assets/pilot.png";
import counsultingImage from "../public/assets/BlueBall.png";
import satellite1 from "../public/assets/KometSate.png";
import kometlogo from "../public/assets/kometlogo.png";
import satellite2 from "../public/assets/BluePlane.png";
import Footer from "../components/shared/footer/Footer";
import Work from "../public/assets/company.png";
import WorkedCard from "../components/imageCard/ImageCardWorked";
import Image from "next/image";
import Navigation from "../components/shared/nav/Navigation_v2";
import LeftCard from "../components/services/leftCard";
import RightCard from "../components/services/rightCard";
import { useRouter } from "next/router";
import { Left } from "react-bootstrap/lib/Media";

const ServicesBanner = {
  background: BackgroundImage,
  shape: "",
  title: "Services",
  subtitle: "Fleet Management Consulting",
  text: "SkyIT offers innovative aviation services for Greenhouse Gas Management of fleet using machine learning.",
  button: "",
};
const Orion = {
  picture: OrionLogo,
  text: "Manage your aircraft's lifecycle from cradle to grave under the same umbrella.Let us help you achieve your aviation dreams and write the next chapter in your fleet's story. Orion is best for:",
  orionT: true,
  komet:false,
};

const Komet = {
  picture: kometlogo,
  text: "Say goodbye to manual flight data entry and hello to automatic flight data recording backed by advanced machine learning. Elevate your aircraft management with Komet and soar toward success.",
  orionT: false,
  komet: true,
};

const OrionDuo = {
  picture: OrionDuoLogo,
  text: "Imagine a new era where an integration between all aspects of your flight line operations such as Ground Service Operations, Flight Networks, Aircraft IoT Data, and ATC delays in one powerful solution, Orion-Duo.",
};


const CardThreeProps = {
  title: "Who We've Worked With",
  image: Work,
};
""
const Services: NextPage = () => {
    const orionRef = useRef<HTMLDivElement>(null)
    const orionDuoRef = useRef<HTMLDivElement>(null)
    const kometRef = useRef<HTMLDivElement>(null)

    const router = useRouter();

    const scrollToOrion = (ref: any) =>{
      // window.scrollTo({
      //   top: ref.offsetTop,
      //   left: 0,
      //   behavior: 'instant'
      //   // behavior: 'instant'
      // })
      // ref.current.scrollIntoView()
    } 

    const scrollToKomet = (ref: any) => {
      // window.scrollTo({
      //   top: ref.offsetTop,
      //   left: 0,
      //   behavior: 'instant'
      // })
      // ref.current.scrollIntoView()
    }

    const scrollToOrionDuo = (ref: any) => {
      // window.scrollTo({
      //   top: ref.offsetTop,
      //   left: 0,
      //   behavior: 'instant'
      // })
      // ref.current.scrollIntoView()
    }

    
    useEffect(()=>{
      if (router.asPath==="/services#orionSection")
      {
        // scrollToOrion(orionRef.current)
        if (orionRef.current)
        {
          orionRef.current.scrollIntoView()
        }
        // window.history.replaceState("remove section from url", "Services",router.pathname)
      }

      if (router.asPath==="/services#orionDuoSection")
      {
        if (orionDuoRef.current)
        {
          orionDuoRef.current.scrollIntoView()
        }
        // window.history.replaceState("remove section from url", "Services", router.pathname)
      }

      if (router.asPath==="/services#kometSection")
      {
        // scrollToKomet(kometRef.current)
        if(kometRef.current)
        {
          kometRef.current.scrollIntoView()
        }
        // window.history.replaceState("remove section from url", "Services", router.pathname)
      }
      // const addLink = (event: PopStateEvent) =>{
      //   event.preventDefault()
      //   if(router.asPath.includes("#")){
      //     window.history.pushState({}, "", "/services");
      //   }
      // }

      // window.addEventListener("popstate", addLink)
    }, [])
  
  return (
    <>
      <Head>
        <title>Services</title>
        <meta name="description" content="Desc goes here" />
        <link rel="icon" href="/favicon.ico" />
        <link
          href="https://fonts.googleapis.com/css?family=Inter"
          rel="stylesheet"
        />
      </Head>
      <div
        style={{ color: "#FFFFFF", background: "black", overflow: "hidden" }}
      >
        

        <div className={styles["star-background"]}>
        <div className={styles["nav"]} style={{marginBottom: '20vh'}}>
          <Navigation />
        </div>
          {/* <Banner {...ServicesBanner} /> */}
          <div className={styles["hand-banner"]}>
            <Image alt="image" src={hand} className={styles["robot-hand"]} />
            <div className={styles["hand-text"]}>
              <h1 className={styles["service-title"]}>Services</h1>
              <h4 className={styles["offer-title"]}>Fleet Management Consulting</h4>
              <h4 className={styles["offer-text"]}>
              Let our world-class consulting services take your fleet management stress away. Our team is ready to serve your needs with:
              </h4 >
              <li>Asset procurement</li>
              <li>Fleet management policies and procedures</li>
                <li>Fleet maintenance management</li>
                <li>Fleet Technology</li>
                <li>Fleet management regulatory compliance</li>
                <li>Fuel management and bulk fuel orders</li>
                <li>Fleet financial planning and budgeting</li>
                <li>And much more!</li>
            </div>
          </div>
          <div className={styles['subCategories']}>
            <div className={styles['OrionText']} ref={orionRef}>
              <div className={styles['OrionPic']}>
              <Image alt="image" src={counsultingImage} className={styles["rotate-plane"]} />
              </div>
              <RightCard {...Orion}/>
              
            </div>
            <div className={styles['OrionDuoText']} ref={orionDuoRef}>
              <div className={styles['OrionDuoPic']}>
              <Image alt="image" src={satellite2} className={styles["OrionDuoPlane"]} />
              </div>
              <LeftCard {...OrionDuo} />
            </div>
            <div className={styles['KometText']} ref={kometRef}>
              <div className={styles["komet-sate"]}>
              <Image alt="image" src={satellite1} className={styles["yellow-sate"]} />
              </div>
              {/* <div className={styles["komet-logo"]}>
              <Image alt="image" src={kometlogo}/>
              </div> */}
              <div className={styles["komet-desc"]}>
              <RightCard {...Komet} />
              </div>
            </div>
          </div>

          <div className={styles["partner"]}>
          <Card className={styles["servicesStars"]}>
            <WorkedCard {...CardThreeProps} />
          </Card>
          </div>
          <Footer />
        </div>
      </div>
    </>
  );
};

export default Services;
