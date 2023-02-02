import { FC } from "react";
import type { NextPage } from "next";
import Head from "next/head";

import Navigation from "../shared/nav/Navigation"

import Card from "react-bootstrap/Card";
import styles from "./ImageCard.module.scss";
import Image from "next/image";
import Button from "react-bootstrap/Button";

import StartHere from "./../../public/assets/culture-start-here-button.png";
import Link from "next/link";

import StartHere from "../../public/assets/culture-start-here-button.png";
import Link from "next/link";
import Navigation from "../shared/nav/Navigation_v2";

import { relative } from "path";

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
        <Navigation />
        <div className={styles["banner-overlay"]}>
          <div className={styles["banner-text"]}>
            <Card.Title className={styles["banner-title"]}>{title}</Card.Title>
            <Card.Text className={styles["banner-description"]}>
              {text}
            </Card.Text>
            <Link href="/contact-us">
              <Button className={styles["start-here-button"]}>
                <Image alt="start-here-button" src={StartHere}></Image>
              </Button>
            </Link>
          </div>
        </div>
      </Card>
    </>
  );
};

export default Banner;

export default Banner;

