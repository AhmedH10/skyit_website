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
                            <Image 
                                alt="image"
                                src={ buttontext }
                            />
                                
                        </Card.Body>

                        <Card.Body>
                        {/* <div className={styles['img-orion']}>
                            <Image 
                            alt="image"
                            src={ image }
                            />
                        </div> */}
                        </Card.Body>
                    </Card>
                </CardGroup>
        </div>
    );
};

export default OrionCard;
