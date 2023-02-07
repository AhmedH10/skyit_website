import { FC } from "react";
import type { NextPage } from "next";
import Head from "next/head";
import Card from "react-bootstrap/Card";
import styles from "./Banner.module.scss";
import Image from "next/image";
import Button from "react-bootstrap/Button";
import StartHere from "../../../public/assets/culture-start-here-button.png";
import Navigation from "../nav/Navigation_v2";

interface Props {
  background: any;
  shape: any;
  title: string;
  text: string;
}

const Banner: FC<Props> = ({ background, shape, title, text }) => {
  return (
    <>
      <Card className={styles["banner"]}>
        <div className={styles["nav"]}>
          <Navigation />
        </div>
        <div className={styles["background-wrapper"]}>
          <Image alt="banner-background" src={background} layout="fill"></Image>
        </div>
        <div className={styles["banner-overlay"]}>
          <Image alt="banner-shape" src={shape}></Image>
          <Card.ImgOverlay className={styles["banner-text"]}>
            <Card.Title className={styles["banner-title"]}>{title}</Card.Title>
            <Card.Text className={styles["banner-description"]}>
              {text}
            </Card.Text>
            <Button className={styles["start-here-button"]}>
              <Image alt="start-here-button" src={StartHere}></Image>
            </Button>
          </Card.ImgOverlay>
        </div>
      </Card>
    </>
  );
};

export default Banner;
