import type {NextPage} from 'next';
import React from 'react';
import Head from 'next/head';
import dynamic from 'next/dynamic';
import {useEffect, useRef} from "react";
import styles from "../components/imageCard/ImageCard.module.scss";
// import Globe from '../components/map/PlainGlobe';
import IsMobileDevice from "../components/shared/utils/mobile_util";
import Globe from '../components/globe/PlainGlobe';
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
    let text = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu pellentesque viverra gravida"

    const topofHome = useRef<HTMLDivElement>(null);

    useEffect(() => {
            if (topofHome.current)
            {
                topofHome.current.scrollIntoView()
            }
      }, [])


    return (
        <>
            <div ref={topofHome}>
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


                <div style={{backgroundColor: 'black'}}>

                    <div>
                        <Globe/>
                    </div>  
                    <OrionCard text={text}/>
                    <div className={styles['orionduo-komet-bg']}>
                        <OrionDuoCard text={text}/>
                        <KometCard text={text}/>
                    </div>
                    <Footer/>
                </div>


            </div>
            {/* </div> */}
        </>
    )
}

export default Home