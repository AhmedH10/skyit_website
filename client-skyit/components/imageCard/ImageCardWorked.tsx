import { FC } from "react";
import { Card } from "react-bootstrap";
import styles from "./ImageCard.module.scss";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Image from "next/image";
interface WorkProps {
    image: any;
  }

  const WorkHowCard: FC<WorkProps> = ({ image }) => {
    return (
      <>
        <Card className={styles["workbackground"]}>
          <Image
            alt="work-image"
            src={image}
            className={styles["workImage"]}
          ></Image>
        </Card>
      </>
    );
  };
interface Props {
  title: string;
  image: any;
}

const WorkedCard: FC<Props> = ({
  title,
  image,
}) => {
  return (
    <>
    <Card className={styles["work-card"]}>
      <h1 className={styles["work-header"]}>{title}</h1>
      <Row className="justify-content-center">
        <Col>
          <WorkHowCard {...{ image: image}} />
        </Col>
      </Row>
    </Card>
  </>
);
};

export default WorkedCard;
