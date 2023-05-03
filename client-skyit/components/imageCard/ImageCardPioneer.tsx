import styles from "../imageCard/ImageCard.module.scss";
import Card from 'react-bootstrap/Card';
import CardGroup from 'react-bootstrap/CardGroup';
import Image from "next/image";
import Button from 'react-bootstrap/Button';
import Navigation from "../shared/nav/Navigation_v2";
import PromisesCard from './ImageCardPromises';

interface Props {
    titleA: any;
    // titleB: any;
    // titleC: any;
    text: any;
    buttontext: any;
    image: any;
}

const CardFiveProps = {
    title: "Our Promises",
    value1: "Reliable.",
    text1: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas.",
    value2: "Technological.",
    text2: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas.",
    value3: "Innovating.",
    text3: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas.",
  }

const PioneerCard: React.FC<Props> = ({
    titleA,
    text,
    buttontext,
    image
}) => {
    return (
        
        <div className={styles['pioneer-bg']}>
            <Navigation/>
            <CardGroup className={styles['home-cards']}>
                    <Card className={styles['left']}>
                        <Card.Body>
                            <Card.Text className={styles['title-text']}>
                                {titleA}  
                            </Card.Text>
                            {/* <Card.Text className={styles['title-text']}>
                                {titleB}  
                            </Card.Text>
                            <Card.Text className={styles['title-text']}>
                                {titleC}  
                            </Card.Text> */}
                            <Card.Text className={styles['text']}>
                                {text}  
                            </Card.Text> 
                            <Image 
                                alt="image"
                                src={ buttontext }
                                style={{display: "block", justifyContent: 'center', alignContent: 'center'}}
                            />   
                        {/* </Card.Body> */}
                    {/* </Card> */}
                    {/* <Card className={styles['right']}>
                        {/* <div className={styles['img-pioneer']}>
                            <Image 
                            alt="image"
                            src={ image }
                            />
                        </div> */}
                        {/* <div className={styles['img-flight-line']}>
                            <Image 
                            alt="image"
                            src={ imageB }
                            />
                        </div> */}
                    {/* </Card> */}
                    {/* </Card> */}
                    </Card.Body>
                    </Card>
                </CardGroup>

                {/* <CardGroup>
                    <PromisesCard {...CardFiveProps} />
                </CardGroup> */}
                
        </div>
    );
};

export default PioneerCard;
