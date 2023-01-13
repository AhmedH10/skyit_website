import styles from "../imageCard/ImageCard.module.scss";
import Card from 'react-bootstrap/Card';
import CardGroup from 'react-bootstrap/CardGroup';
import Image from "next/image";
import Button from 'react-bootstrap/Button';

interface Props {
    titleA: any;
    titleB: any;
    titleC: any;
    text: any;
    buttontext: any;
    image: any;
}

const PioneerCard: React.FC<Props> = ({
    titleA,
    titleB,
    titleC,
    text,
    buttontext,
    image,
}) => {
    return (
        <div className={styles['pioneer-bg']}>
            <CardGroup className={styles['pioneer-card']}>
                    <Card className={styles['left']}>
                        <Card.Body>
                            <Card.Text className={styles['title-text']}>
                                {titleA}  
                            </Card.Text>
                            <Card.Text className={styles['title-text']}>
                                {titleB}  
                            </Card.Text>
                            <Card.Text className={styles['title-text']}>
                                {titleC}  
                            </Card.Text>
                            <Card.Text className={styles['text']}>
                                {text}  
                            </Card.Text>
                            <Button className={styles['about-us-button']}>
                                {buttontext}
                            </Button>
                                
                        </Card.Body>
                    </Card>
                    <Card className={styles['right']}>
                        <div className={styles['img-pioneer']}>
                            <Image 
                            alt="image"
                            src={ image }
                            />
                        </div>
                    </Card>
                </CardGroup>
        </div>
    );
};

export default PioneerCard;
