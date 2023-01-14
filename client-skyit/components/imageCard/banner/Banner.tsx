import { FC } from "react";
import type { NextPage } from "next";
import Head from "next/head";
import Card from "react-bootstrap/Card";
import styles from "../ImageCard.module.scss";
import Image from "next/image";
import Button from "react-bootstrap/Button";
import StartHere from "../../../public/assets/culture-start-here-button.png";
import Link from "next/link";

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
        <Image
          alt="banner-image"
          src={background}
          className={styles["banner-img"]}
        ></Image>
        <div className={styles["banner-overlay"]}>
          <Image alt="banner-shape" src={shape}></Image>
          <Card.ImgOverlay className={styles["banner-text"]}>
            <Card.Title className={styles["banner-title"]}>{title}</Card.Title>
            <Card.Text className={styles["banner-description"]}>
              {text}
            </Card.Text>
            <Link href="/contact-us">
              <Button className={styles["start-here-button"]}>
                <Image alt="start-here-button" src={StartHere}></Image>
              </Button>
            </Link>
          </Card.ImgOverlay>
        </div>
      </Card>
    </>
  );
};

export default Banner;
