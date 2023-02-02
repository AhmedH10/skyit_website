import '../styles/globals.css'
import type { AppProps } from 'next/app'
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/variables.scss";
import Navigation from "../components/shared/nav/Navigation";
import Navigation_v2 from '../components/shared/nav/Navigation_v2';

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      {/* <Navigation />   */}
	  {/* <Navigation_v2 /> */}
      <Component {...pageProps} />
    </>
  );
}

export default MyApp
