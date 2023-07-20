import type {NextPage} from 'next';
import React from 'react';
import Head from 'next/head';
import dynamic from 'next/dynamic';
import {useEffect, useRef} from "react";
import styles from "../components/imageCard/ImageCard.module.scss";
// import Globe from '../components/map/PlainGlobe';
import IsMobileDevice from "../components/shared/utils/mobile_util";
import Globe from '../components/globe/PlainGlobe';
import Navigation from "../../client-skyit/components/shared/nav/Navigation_v2"
import Footer from '../components/shared/footer/Footer';

const OrionCard = dynamic(
    () => import('../components/imageCard/ImageCardOrion'),
    {ssr: false}
)

const KometCard = dynamic(
    () => import('../components/imageCard/ImageCardKomet'),
    {ssr: false}
)
const OrionDuoCard = dynamic(
    () => import('../components/imageCard/ImageCardOrionDuo'),
    {ssr: false}
)

// const Cesium = dynamic(
//     () => import('../components/map/Cesium'),
//     { ssr: false }
//   )


const Home: NextPage = () => {
    let text1 = "Take charge of your aviation fleet's success with our cloud-based asset management solution.";
    let text2 = "Integrate your below-the-wing operations with above-the-wing operations under a single platform.";
    let text3 = "Effortlessly track your aircraft's flight time with Komet's advanced machine-learning technology.";

    const topofHome = useRef<HTMLDivElement>(null);

    useEffect(() => {
            document.documentElement.scrollIntoView()
      }, [])


    return (
        <>
            <div ref={topofHome} style={{backgroundColor: 'black'}}>
                <Head>
                    <title>SkyIT</title>
                    <meta
                        name="description"
                        content="webpage"
                    />
                    <link rel="stylesheet" href="cesium/Widgets/widgets.css"/>
                    <link href="https://fonts.googleapis.com/css?family=Inter" rel='stylesheet'/>
                    <link rel="icon" href="/favicon.ico"/>
                </Head>


                <div style={{backgroundColor: 'black', display: 'flex', flexDirection: 'column', marginBottom: '15%'}}>

                    <Navigation />

                    <Globe/>
                    <OrionCard text={text1}/>
                    <div className={styles['orionduo-komet-bg']}>
                        <OrionDuoCard text={text2}/>
                        <KometCard text={text3}/>
                    </div>
                </div>

                <Footer/>
            </div>
            {/* </div> */}
        </>
    )
}

export default Home