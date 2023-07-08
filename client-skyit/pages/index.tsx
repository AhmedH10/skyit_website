import type { NextPage } from 'next';
import React from 'react';
import Head from 'next/head';
import dynamic from 'next/dynamic';
// import OrionCard from '../components/imageCard/ImageCardOrion';

import KometCard from '../components/imageCard/ImageCardKomet';
import OrionDuoCard from '../components/imageCard/ImageCardOrionDuo';
// import PioneerCard from '../components/imageCard/ImageCardPioneer';
// import ValuesCard from '../components/imageCard/ImageCardPromises';
import styles from "../components/imageCard/ImageCard.module.scss";
import Globe from '../components/map/PlainGlobe';

const OrionCard = dynamic(
    () => import('../components/imageCard/ImageCardOrion'),
    {ssr: false}
)

// const Cesium = dynamic(
//     () => import('../components/map/Cesium'),
//     { ssr: false }
//   )


const Home: NextPage = () => {
  let text="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu pellentesque viverra gravida"
  return (
    <>
    <div>
    <Head>
        <title>SkyIT</title>
        <meta
          name="description"
          content="webpage"
        />
        <link rel="stylesheet" href="cesium/Widgets/widgets.css" />
        <link href="https://fonts.googleapis.com/css?family=Inter" rel='stylesheet'/>
        <link rel="icon" href="/favicon.ico" />
      </Head>


        <Globe />
        <OrionCard text={text}/>
        <div className={styles['orionduo-komet-bg']}>
          <OrionDuoCard text={text}/>
          <KometCard text={text}/>
        </div>

        
      </div>
    {/* </div> */}
      </>
  )
}

export default Home