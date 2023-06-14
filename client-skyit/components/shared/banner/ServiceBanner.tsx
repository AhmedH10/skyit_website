import { FC } from "react";
import type { NextPage } from "next";
import Head from "next/head";
import Card from "react-bootstrap/Card";
import styles from "./Career.module.scss";
import Image from "next/image";
import Button from "react-bootstrap/Button";
import Link from "next/link";
import Navigation from "../nav/Navigation_v2";

interface Props {
  background?: any;
  // shape: any;
  title?: string;
  text?: string;
  // button: any;
}

const Banner: FC<Props> = ({ background, /*shape,*/ title, text /*button*/ }) => {
  return (
    <>
      <Card className={styles["banner"]} style={{marginTop: "2em"}}>

        <div className={styles["background-wrapper"]}>
          <Image className = {styles["banner-bg"]} alt="banner-background" src={background}></Image>
        </div>
        <div className={styles["banner-overlay"]} style={{position: "relative"}}>
          {/* <Image alt="banner-shape" src={shape}></Image> */}
          <h1 className={styles["banner-title"]}>{title}</h1>
          <p className={styles["banner-description"]}>{text}</p>
          {/*<Link href="/contact-us">
            <Button className={styles["start-here-button"]} variant="">
              <Image alt="start-here-button" src={button}></Image>
            </Button>
          </Link> */}
        </div>
      </Card>
    </>
  );
};

export default Banner;