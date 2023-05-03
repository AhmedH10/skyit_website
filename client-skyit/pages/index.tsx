import type { NextPage } from 'next';
import Head from 'next/head';

import PioneersCard from '../components/imageCard/ImageCardPioneer';
import PromisesCard from '../components/imageCard/ImageCardPromises';
import OrionCard from '../components/imageCard/ImageCardOrion';
import OrionDuoCard from '../components/imageCard/ImageCardOrionDuo';
import AirlineCard from '../components/imageCard/ImageCardAirline';
import airtrafficImage from '../public/assets/airtraffic.png';
import orionImage from '../public/assets/img-orion.png'
import orionDuoImage from '../public/assets/img-orionduo.png'
import airlineImage from '../public/assets/img-airline.png'
import aboutUsButton from '../public/assets/about-us-button.png'
import visitOrionButton from '../public/assets/visit-orion-button.png'
import learnMoreButton from '../public/assets/learn-more-button.svg'
import Promise1 from '../public/assets/img-promise1.png'
import Promise2 from '../public/assets/img-promise2.png'
import Promise3 from '../public/assets/img-promise3.png'


const CardOneProps = {
    titleA: "Pioneering Aviation Technology of the Future",
    // titleB: "Aviation Technology",
    // titleC: "of the Future",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu pellentesque viverra gravida.",
    buttontext: learnMoreButton,
    image: airtrafficImage,
}

const CardTwoProps = {
  servicesTitle: "Our Services",
  title: "Orion",
  text: "SkyIT specializes in providing support for aviation businesses by offering Software Web Services. Our solutions help businesses maximize their asset utilization and reduce overall costs. See latest news about our current exciting project.",
  buttontext: learnMoreButton,
  image: orionImage,
}

const CardThreeProps = {
  title: "Orion Duo",
  text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu pellentesque viverra gravida.",
  buttontext: learnMoreButton,
  image: orionDuoImage,
}

const CardFourProps = {
  title: "Komet",
  text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu pellentesque viverra gravida.",
  buttontext: learnMoreButton,
  image: airlineImage,
}

const CardFiveProps = {
  title: "SkyIT's Promises",
  // image1: Promise1,
  value1: "Reliable.",
  // text1: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas.",
  // image2: Promise2,
  value2: "Technological.",
  // text2: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas.",
  // image3: Promise3,
  value3: "Innovation.",
  // text3: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas.",
}

const Home: NextPage = () => {
  return (
    <>
    <Head>
        <title>SkyIT</title>
        <meta
          name="description"
          content="webpage"
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div className='home-container'>
        <div className='dotted-line-container'>
          <img src='assets/Dotted-line.png' alt='dotted-line' className='dotted-line'/>
        
          <PioneersCard {...CardOneProps} />
          <PromisesCard {...CardFiveProps} />
          <OrionCard {...CardTwoProps} />
          {/* <OrionDuoCard {...CardThreeProps} /> */}
          <AirlineCard {...CardFourProps} />
        </div>
      </div>
    </>
    
  )
}

export default Home
