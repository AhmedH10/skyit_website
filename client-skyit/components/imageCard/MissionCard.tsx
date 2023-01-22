import { FC } from "react";
import { Card } from "react-bootstrap";
import styles from "./ImageCard.module.scss";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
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
          <Row>
            <Col xxl={10}>
              <p className={styles["mission-text"]}>{text}</p>
            </Col>
            <Col xxl={2} style={{marginTop: "auto"}}>
              <div className={styles["mission-image"]}>
                <Image alt="robot-image" src={image}></Image>
              </div>
            </Col>
          </Row>
        </Card>
      </Card>
    </>
  );
};

export default MissionCard;
