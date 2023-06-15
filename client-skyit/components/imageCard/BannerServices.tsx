import { FC } from "react";
import type { NextPage } from "next";
import Head from "next/head";
import Card from "react-bootstrap/Card";
import styles from "./ImageCard.module.scss";
import Image from "next/image";
import Button from "react-bootstrap/Button";
import StartButton from "../../public/assets/start_here.png";
import Link from "next/link";
import Navigation from "../shared/nav/Navigation_v2";
import { relative } from "path";

interface Props {
  backgroundImage: any;
  cardImage: any;
  title:string;
  text: string;

}

const BannerServices: FC<Props> = ({
  backgroundImage,
  cardImage,
  title,
  text }) => {
  return (
    <>
      <Card className={styles["bannerServices"]}>
        <div className={styles["overlayServices"]}>
          <Navigation/>
          <div className={styles["bannerServices-text"]}>
            <Card.Title className={styles["bannerServices-title"]}>{title}</Card.Title>
            <Card.Text className={styles["bannerServices-desc"]}>
              {text}
            </Card.Text>
            <Link href="/contact-us">
              <Button className={styles["start-button"]}>
                <Image alt="start here" src={StartButton}></Image>
              </Button>
            </Link>
          </div>
        </div>
      </Card>
    </>
  );
};

export default BannerServices;