import type {NextPage} from 'next';
import React from 'react';
import Head from 'next/head';
import dynamic from 'next/dynamic';
import styles from "../components/imageCard/ImageCard.module.scss";
// import Globe from '../components/map/PlainGlobe';
import IsMobileDevice from "../components/shared/utils/mobile_util";
import Globe from '../components/globe/PlainGlobe';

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

    return (
        <>
            <div>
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

                    <Globe/>
                    <OrionCard text={text1}/>
                    <div className={styles['orionduo-komet-bg']}>
                        <OrionDuoCard text={text2}/>
                        <KometCard text={text3}/>
                    </div>
                </div>


            </div>
            {/* </div> */}
        </>
    )
}

export default Home