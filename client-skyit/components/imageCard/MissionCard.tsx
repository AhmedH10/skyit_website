import { FC } from "react";
import { Card } from "react-bootstrap";
import styles from "./ImageCard.module.scss";
import Image from "next/image";

interface Props {
  textBox: any;
  image: any;
  title: string;
  text: string;
}

const MissionCard: FC<Props> = ({ textBox, image, title, text }) => {
  return (
    <>
      <Card className={styles["culture-card"]}>
        <h1 className={styles["culture-header"]}>{title}</h1>;
        <div className={styles["mission-body"]}>
          <Image
            alt="text-box"
            src={textBox}
          ></Image>
          
          <div className={styles["mission-image-location"]}>
            <Image
              alt="robot-image"
              src={image}
              className={styles["mission-image"]}
            ></Image>
          </div>
          <Card.Text className={styles["mission-text"]}>{text}</Card.Text>
        </div>
      </Card>
    </>
  );
};

export default MissionCard;
