import styles from "../imageCard/ImageCard.module.scss";
import Card from 'react-bootstrap/Card';
import CardGroup from 'react-bootstrap/CardGroup';
import Image from "next/image";
import Button from 'react-bootstrap/Button';

interface Props {
    title: any;
    text: any;
    buttontext: any;
    image: any;
}

const OrionDuoCard: React.FC<Props> = ({
    title,
    text,
    buttontext,
    image,
}) => {
    return (
        <div className={styles['orionduo-bg']}>
            <CardGroup className={styles['home-cards']}>
                <Card className={styles['right']}>
                        <div className={styles['img-orionduo']}>
                            <Image 
                            alt="image"
                            src={ image }
                            />
                        </div>
                    </Card>
                    <Card className={styles['left']}>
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
                    
                </CardGroup>
        </div>
    );
};

export default OrionDuoCard;
