import { FC } from "react";
import { Card } from "react-bootstrap";
import { CardGroup } from "react-bootstrap";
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
  image1: any;
  image2: any;
  image3: any;
  image4: any;
  image5: any;

 
}

const WorkedCard: FC<Props> = ({
  title,
  image1,
  image2,
  image3,
  image4,
  image5

}) => {
  return (
    <>
    <Card className={styles["work-card"]}>
      <h1 className={styles["work-header"]}>{title}</h1>
      <Row className="justify-content-center">
        <Col xxl={2} md={2} sm={4} xs ={4}>
          <WorkHowCard {...{ image: image2}} />
        </Col>
        <Col xxl={2} md={2} sm={4} xs ={4}>
          <WorkHowCard {...{ image: image4 }} />
        </Col>
        
        <Col xxl={2} md={2} sm={4} xs ={4} style={{ marginTop: '5px' }}>
          <WorkHowCard {...{ image: image1}} />
        </Col>
      </Row>
      
      <Row className="justify-content-center">
        
        <Col xxl={2} md={2} sm={4} xs ={4}>
          <WorkHowCard {...{ image: image3 }} />
        </Col>
        
        <Col xxl={2} md={2} sm={4} xs ={4}>
          <WorkHowCard {...{ image: image5}} />
        </Col>
      </Row>
      
    
    </Card>
  </>
);
};

export default WorkedCard;
