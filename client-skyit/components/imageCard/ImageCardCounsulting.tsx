import styles from "../imageCard/ImageCard.module.scss";
import Card from 'react-bootstrap/Card';
import CardGroup from 'react-bootstrap/CardGroup';
import Image from "next/image";
import Button from 'react-bootstrap/Button';
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
interface Props {
    title: any;
    text: any;
    buttontext: any;
    image: any;
}

const CounsultingCard: React.FC<Props> = ({
    title,
    text,
    buttontext,
    image,
}) => {
    return (
        <div className={styles['counsult-bg']}>
            <CardGroup className={styles['counsulting-cards']}>
            <Row>
        <Col sm={12} md={6}>
        <Card className={styles['left-consult']}>
                        <Card.Body>
                            <Card.Text className={styles['small-title']}>
                                {title}  
                            </Card.Text>
                            <Card.Text className={styles['text']}>
                                {text}  
                            </Card.Text>
                            <Image 
                                alt="image"
                                src={ buttontext }
                            />
                                
                        </Card.Body>
                    </Card>
                    </Col>
                    <Col sm={12} md={6}>
                    <Card className={styles['right-consult']}>
                        <div className={styles['img-consult']}>
                            <Image 
                            alt="image"
                            src={ image }
                            />
                        </div>
                    </Card>
                    </Col>
        </Row>
                  
                </CardGroup>
        </div>
    );
};

export default CounsultingCard;
