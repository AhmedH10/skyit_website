import { FC } from "react";
import type { NextPage } from "next";
import Head from "next/head";
import Card from "react-bootstrap/Card";
import styles from "./Banner.module.scss";
import Image from "next/image";
import Button from "react-bootstrap/Button";
import Link from "next/link";
import Navigation from "../nav/Navigation_v2";

interface Props {
  background: any;
  title: string;
  text: string;
  subtitle: string;
}

const Banner: FC<Props> = ({ background, title, text, subtitle}) => {
  return (
    <>
        <div className={styles["nav"]}>
          <Navigation />
        </div>
      <Card className={styles["banner"]}>
        

        <div className={styles["background-wrapper"]}>
        <Image className={styles["banner-bg"]} alt="banner-background" src={background} layout="fill" style={{ width: '100%' }} />

        </div>
        <div className={styles["style"]}>fdsfdsfsdfs</div>
        <div className={styles["banner-overlay"]}>
          <Card.ImgOverlay className={styles["banner-text"]}>
          <h1 className={styles["banner-title"]}>{title}</h1>
          <h1 className={styles["banner-subtitle"]}>{subtitle}</h1>
            <h4 className={styles["banner-description"]}>{text}</h4>
            
          </Card.ImgOverlay>
        </div>
        
          
            
          
      </Card>
    </>
  );
};

export default Banner;
