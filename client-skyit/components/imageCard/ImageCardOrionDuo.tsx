import styles from "../imageCard/ImageCard.module.scss";
import Card from 'react-bootstrap/Card';
import CardGroup from 'react-bootstrap/CardGroup';
import Image from "next/image";
import Button from 'react-bootstrap/Button';
import learnMoreButton from '../../public/assets/learn-more-button.png';
import OrionDuo from "../../public/assets/Orion_Duo_title.png";

interface Props {
    // title: any;
    // text: any;
    // buttontext: any;
    // image: any;
}

const OrionDuoCard: React.FC<Props> = ({
    // title,
    // text,
    // buttontext,
    // image,
}) => {
    return (
        <div className={styles['orionduo-bg']}>
            <CardGroup className={styles['orion-duo-card']}>
                {/* <Card className={styles['right']}>
                        <div className={styles['img-orionduo']}>
                            <Image 
                            alt="image"
                            src={ image }
                            />
                        </div>
                    </Card> */}
                    <Card>
                        <Card.Body>
                            <div className={styles['img-orionduo']}>
                                <Image 
                                    alt="image"
                                    src={ OrionDuo}
                                />
                            </div>
                            <Card.Text className={styles['text']}>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu pellentesque viverra gravida
                            </Card.Text>
                            <Image 
                                alt="image"
                                src={ learnMoreButton }
                            />
                                
                        </Card.Body>
                    </Card>
                    
                </CardGroup>
        </div>
    );
};

export default OrionDuoCard;
