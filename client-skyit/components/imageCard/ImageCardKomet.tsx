import styles from "../imageCard/ImageCard.module.scss";
import Card from 'react-bootstrap/Card';
import CardGroup from 'react-bootstrap/CardGroup';
import Image from "next/image";
import Button from 'react-bootstrap/Button';
import learnMoreButton from '../../public/assets/learn-more-button.png'
import Footer from "../shared/footer/Footer";
import KometRobot from "../../public/assets/Komet_Robot.png";
import KometPhone from "../../public/assets/Komet_Phone.png";

interface Props {
    // title: any;
    // text: any;
    // buttontext: any;
    // image: any;
}

const KometCard: React.FC<Props> = ({
    // title,
    // text,
    // buttontext,
    // image,
}) => {
    return (    
        <div className={styles['komet-bg']}>
            <CardGroup className={styles['home-cards']}>
                    <Card className={styles['left']}>
                    <div className={styles['komet-images']}>
                            <Image 
                                alt="image" 
                                src={KometPhone}
                            />
                            <Image
                                 alt="image" 
                                 src={KometRobot}
                            />
                        </div>
                    </Card>
                    <Card className={styles['right']}>
                        <Card.Body>
                            <div className={styles['komet-description']}>
                                <Card.Text className={styles['small-title']}>
                                    Komet  
                                </Card.Text>
                                <Card.Text className={styles['text']}>
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu pellentesque viverra gravida
                                </Card.Text>
                            </div>
                        </Card.Body>
                        
                    <Card.Body>
                            <div className={styles['komet-button']}>
                                <Image 
                                    alt="image"
                                    src={ learnMoreButton }
                                />  
                            </div>
                    </Card.Body>
                    </Card>
                    </CardGroup>
                {/* <Footer/> */}
                <div className={styles['home-footer']}><Footer/></div>
        </div>
        
        
    );
};

export default KometCard;
