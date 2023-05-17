import type { NextPage } from 'next';
import React from 'react';
import Head from 'next/head';
import dynamic from 'next/dynamic';
import Navigation_v2 from '../components/shared/nav/Navigation_v2';
const Cesium = dynamic(
    () => import('../components/map/Cesium'),
    { ssr: false }
  )


const Home: NextPage = () => {
  return (
    <>
    <Head>
        <title>SkyIT</title>
        <meta
          name="description"
          content="webpage"
        />
        <link rel="stylesheet" href="cesium/Widgets/widgets.css" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Cesium />
      <Navigation_v2 />
    </>
  )
}

export default Home;
