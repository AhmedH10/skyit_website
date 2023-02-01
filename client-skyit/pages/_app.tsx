import "../styles/globals.css";
import type { AppProps } from "next/app";
import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/variables.scss";

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>

      <Navigation />

      <Component {...pageProps} />
    </>
  );
}

export default MyApp;
