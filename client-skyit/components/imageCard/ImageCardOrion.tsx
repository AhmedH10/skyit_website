import styles from "../imageCard/ImageCard.module.scss";
import Card from 'react-bootstrap/Card';
import CardGroup from 'react-bootstrap/CardGroup';
import Image from "next/image";
import Button from 'react-bootstrap/Button';

interface Props {
    servicesTitle: any;
    title: any;
    text: any;
    buttontext: any;
    image: any;
}

const OrionCard: React.FC<Props> = ({
    servicesTitle,
    title,
    text,
    buttontext,
    image,
}) => {
    return (
        <div className={styles['orion-bg']}>
            {/* <Card.Text className={styles['orion-title']}>
                {servicesTitle}  
            </Card.Text> */}
            <CardGroup className={styles['home-cards']}>
                    <Card className={styles['left']}>
                        <Card.Body>
                                {/** orion goes here*/}
                        </Card.Body>
                    </Card>
                    <Card className={styles['right']}>
                        <Card.Body>
                            <Card.Text className={styles['small-title']}>
                                {title}  
                            </Card.Text>
                            <Card.Text className={styles['text']}>
                                {text}  
                            </Card.Text>
                        </Card.Body>
                        <Card.Body>
                            {/** Microsoft notice goes here*/}
                        </Card.Body>
                        <Card.Body className={styles['orion-button']}>
                            <Image 
                                alt="image"
                                src={ buttontext }
                            />
                        </Card.Body>

                        <Card.Body>
                        {/* robot goes here */}
                        </Card.Body>
                    </Card>
                </CardGroup>
        </div>
    );
};

export default OrionCard;
