import { FC } from "react";
import { Card } from "react-bootstrap";
import styles from "./ImageCard.module.scss";
import { CardGroup } from "react-bootstrap";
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
        <Card className={styles["mission-body"]}>
          <Card className={styles["mission-text-position"]}>
            <Card.Text className={styles["mission-text"]}>{text}</Card.Text>
          </Card>
          <Card className={styles["mission-image-position"]}>
            <div className={styles["mission-image"]}>
              <Image alt="robot-image" src={image}></Image>
            </div>
          </Card>
        </Card>
        {/*}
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
        */}
      </Card>
    </>
  );
};

export default MissionCard;
