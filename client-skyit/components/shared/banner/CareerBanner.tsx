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
  subText?: string;
  // button: any;
}

const Banner: FC<Props> = ({ background, /*shape,*/ title, text /*button*/, subText }) => {
  return (
    <>
      <Card className={styles["banner"]}>
        <div className={styles["nav"]}>
            <Navigation />
        </div>
        <div className={styles["background-wrapper"]}>
          <Image className = {styles["banner-bg"]} alt="banner-background" src={background}></Image>
        </div>
        <div className={styles["banner-overlay"]}>
          {/* <Image alt="banner-shape" src={shape}></Image> */}
          <h1 className={styles["banner-title"]}>{title}</h1>
          {/*<h5 className={styles["banner-description"]}>{text}</h5>
            <Link href="/contact-us">
            <Button className={styles["start-here-button"]} variant="">
              <Image alt="start-here-button" src={button}></Image>
            </Button>
          </Link> */}
        </div>
      </Card>
      <p className={styles["banner-description"]}>{subText}</p>
    </>
  );
};

export default Banner;
