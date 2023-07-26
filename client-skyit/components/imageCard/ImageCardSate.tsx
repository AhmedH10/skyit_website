import styles from "../imageCard/ImageCard.module.scss";
import Card from "react-bootstrap/Card";
import CardGroup from "react-bootstrap/CardGroup";
import Image from "next/image";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
interface Props {
  title: any;
  text: any;
  image: any;
  image2: any;
}

const ServiceCard: React.FC<Props> = ({ title, text, image,image2 }) => {
  return (
    <div>
      <div className={styles["consulting-cards"]}>
        <Row>
          <Col sm={12} md={6}>
            <Card className={styles["right-consult"]}>
              <div className={styles["shift-up"]}>
                <Image
                  alt="image"
                  src={image}
                  className={styles["yellow-sate"]}
                />
                <div className={styles["komet-logo"]}>
                <Image
                  alt="image"
                  src={image2}
                  
                />
                </div>
              </div>
            </Card>
          </Col>
          <Col sm={12} md={6} className={styles["col-with-margin-top"]}>
            <Card className={styles["sate-text2"]}>
              <Card.Body>
                <Card.Text
                  className={`${styles["small-title"]} ${styles["mobile-title"]}`}
                >
                  {title}
                </Card.Text>
                <Card.Text
                  className={`${styles["intr-text"]} ${styles["mobile-text"]}`}
                >
                  {text}
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default ServiceCard;
