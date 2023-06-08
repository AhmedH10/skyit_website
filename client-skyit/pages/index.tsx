import type { NextPage } from 'next';
import React from 'react';
import Head from 'next/head';
import dynamic from 'next/dynamic';
import OrionCard from '../components/imageCard/ImageCardOrion';
import KometCard from '../components/imageCard/ImageCardKomet';
import OrionDuoCard from '../components/imageCard/ImageCardOrionDuo';
import PioneerCard from '../components/imageCard/ImageCardPioneer';
import ValuesCard from '../components/imageCard/ImageCardPromises';
import styles from "../components/imageCard/ImageCard.module.scss";


const Cesium = dynamic(
    () => import('../components/map/Cesium'),
    { ssr: false }
  )


const Home: NextPage = () => {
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
      <Cesium />

      <div className={styles['hidden-sections']}>
        <OrionCard/>
        <div className={styles['orionduo-komet-bg']}>
          <OrionDuoCard/>
          <KometCard/>
        </div>
      </div>
    </div>
      </>
  )
}

export default Home