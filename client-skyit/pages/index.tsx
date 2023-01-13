import type { NextPage } from 'next';
import Head from 'next/head';
import PioneersCard from '../components/imageCard/ImageCardPioneer';
import OrionCard from '../components/imageCard/ImageCardOrion';
import OrionDuoCard from '../components/imageCard/ImageCardOrionDuo';
import AirlineCard from '../components/imageCard/ImageCardAirline';
import airtrafficImage from '../public/assets/airtraffic.png';
import orionImage from '../public/assets/img-orion.png'
import orionDuoImage from '../public/assets/img-orionduo.png'
import airlineImage from '../public/assets/img-airline.png'


const CardOneProps = {
    titleA: "Pioneering",
    titleB: "Aviation Technology",
    titleC: "of the Future",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu pellentesque viverra gravida.",
    buttontext: "About Us",
    image: airtrafficImage,
}

const CardTwoProps = {
  servicesTitle: "Our Services",
  title: "Orion",
  text: "SkyIT specializes in providing support for aviation businesses by offering Software Web Services. Our solutions help businesses maximize their asset utilization and reduce overall costs. See latest news about our current exciting project.",
  buttontext: "Visit Orion",
  image: orionImage,
}

const CardThreeProps = {
  title: "Orion Duo",
  text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu pellentesque viverra gravida.",
  buttontext: "Learn More",
  image: orionDuoImage,
}

const CardFourProps = {
  title: "Airline Services",
  text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu pellentesque viverra gravida.",
  buttontext: "Learn More",
  image: airlineImage,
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
      <PioneersCard {...CardOneProps} />
      <OrionCard {...CardTwoProps} />
      <OrionDuoCard {...CardThreeProps} />
      <AirlineCard {...CardFourProps} />
    </>
  )
}

export default Home
