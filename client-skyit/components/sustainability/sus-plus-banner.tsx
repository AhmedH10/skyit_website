import { FC } from "react";
import React from "react";
import styles from "./sus-plus.module.css";
import Navigation_v2 from "../shared/nav/Navigation_v2";
import Image from "next/image";
import susPlusBanner from "../../public/assets/Group 412.png"

interface Props {
  image: any;
  title: string;
  text: string;
};

const SusPlusBanner: FC<Props> = ({ image, title, text }) => {
  return (
    <>
      <div className={styles["body"]}>
          <Navigation_v2/>
          <div className={styles["planet"]}>
            <Image className={styles["image"]} alt="image" src={image}></Image>
          </div>
            <div className={styles["info"]}>
              <h1 className={styles["title"]}>{title}</h1>
              <p className={styles["text"]}>{text}</p>
            </div>
      </div>
    </>
  );
};

export default SusPlusBanner;
