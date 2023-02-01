import { FC } from "react";
import { Card } from "react-bootstrap";
import { CardGroup } from "react-bootstrap";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import styles from "./ImageCard.module.scss";
import Image from "next/image";

interface ValuesProps {
  image: any;
  value: string;
  text: string;
}

const ValuesCardValues: FC<ValuesProps> = ({ image, value, text }) => {
  return (
    <>
      <Card className={styles["invisible-background"]}>
        <Image
          alt="values-image"
          src={image}
          className={styles["values-image"]}
        ></Image>
        <h1 className={styles["values-value"]}>{value}</h1>
        <p className={styles["values-value-description"]}>{text}</p>
      </Card>
    </>
  );
};

interface Props {
  title: string;
  description: string;
  image1: any;
  value1: string;
  text1: string;
  image2: any;
  value2: string;
  text2: string;
  image3: any;
  value3: string;
  text3: string;
}

const ValuesCard: FC<Props> = ({
  title,
  description,
  image1,
  value1,
  text1,
  image2,
  value2,
  text2,
  image3,
  value3,
  text3,
}) => {
  return (
    <>
      <Card className={styles["culture-card"]}>
        <h1 className={styles["culture-header"]}>{title}</h1>
        <p className={styles["values-text"]}>{description}</p>
        <Row>
          <Col xl={4}>
            <ValuesCardValues
              {...{ image: image1, value: value1, text: text1 }}
            />
          </Col>
          <Col xl={4}>
            <ValuesCardValues
              {...{ image: image2, value: value2, text: text2 }}
            />
          </Col>
          <Col xl={4}>
            <ValuesCardValues
              {...{ image: image3, value: value3, text: text3 }}
            />
          </Col>
        </Row>
      </Card>
    </>
  );
};

export default ValuesCard;
