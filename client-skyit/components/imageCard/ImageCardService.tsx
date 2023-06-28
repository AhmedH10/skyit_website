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
}

const ServiceCard: React.FC<Props> = ({ title, text, image }) => {
  return (
    <div>
      <div className={styles["counsulting-cards"]}>
        <Row>
          <Col sm={12} md={6}>
            <div className={styles["right-consult"]}>
              <div className={styles["shift-right"]}>
                <Image
                  alt="image"
                  src={image}
                  className={styles["rotate-plane"]}
                />
              </div>
            </div>
          </Col>
          
          <Col sm={12} md={6}>
            <Card className={styles["plane-text"]}>
              <Card.Body>
                <Card.Text className={styles["small-title"]}>{title}</Card.Text>
                <Card.Text className={styles["intr-text"]}>{text}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default ServiceCard;
