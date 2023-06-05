import { FC } from "react";
import { Card, Nav } from "react-bootstrap";
import styles from "./Leadership.module.css";
import Image from "next/image";
import Navigation from "../shared/nav/Navigation_v2";

interface Props {
  image1: any;
  image2: any;
  image3: any;
  title: string;
  text: string;
}

const LeadershipCard: FC<Props> = ({ image1, image2, image3, title, text }) => {
  return (
    <>
      <Card className={styles["lead-body"]}>
        
          <div className={styles["globe"]}>
            <Image alt="image" src={image1}></Image>
              <div className={styles["rectangle"]}>
                <Image alt="image" src={image2} />
                  <div className={styles["info"]}>
                    <h1 className={styles["title"]}>{title}</h1>
                    <p className={styles["text"]}>{text}</p>
                  </div>
              </div>
          </div>
          <div className={styles["curve1"]}>
            <Image className={styles["glow1"]} alt="image" src={image3} />
          </div>

      </Card>
    </>
  );
};

export default LeadershipCard;