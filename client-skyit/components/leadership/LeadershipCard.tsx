import { FC } from "react";
import { Card, Nav } from "react-bootstrap";
import styles from "./Leadership.module.css";
import Image from "next/image";
import Navigation from "../shared/nav/Navigation_v2";

interface Props {
  image1: any;
  image2: any;
  image3: any;
  image4: any;
  title: string;
  text: string;
}

const LeadershipCard: FC<Props> = ({ image1, image2, image3, image4, title, text }) => {
  return (
    <>
      <div className ={styles['Navigation']}>
        <Navigation />
      </div>
      <div className={styles["leadership-body"]}>
        <h2 className={styles["leadership-title"]}>{title}</h2>
        <div className={styles["image-container"]}>
          <div className={styles["image-left"]}>
            <Image alt="Binary" src={image1} />
          </div>
          <div className={styles["image-text-overlay"]}>
            <h2 className={styles["leadership-text"]}>{text}</h2>
          </div>
          <div className={styles["image-middle"]}>
            <Image alt="Ellipse" src={image2} />
          </div>
          <div className={styles["image-right"]}>
            <Image alt="GridText" src={image3} />
          </div>
        </div>
        <div className={styles["image-bottom"]}>
          <Image className={styles["image4"]} alt="Aurora" src={image4} />
        </div>
       
      </div>
    </>
  );
};

export default LeadershipCard;