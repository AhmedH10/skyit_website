import styles from "../imageCard/ImageCard.module.scss";
import Card from 'react-bootstrap/Card';
import CardGroup from 'react-bootstrap/CardGroup';
import Image from "next/image";
import Button from 'react-bootstrap/Button';
import {motion, useAnimation} from 'framer-motion';
import {useEffect} from "react";
import {useInView} from "react-intersection-observer";
import learnMoreButton from '../../public/assets/Group 530 (1).png'
import OrionDuo from "../../public/assets/Orion Duo.png";
import orionduo_tablet from "../../public/assets/duo_bg_343.png";
import fillerText from "../../public/assets/Group 411 (1).png";
import Head from "next/head";
import IsMobileDevice from "../shared/utils/mobile_util";

interface Props {
    // title: any;
    text: any;
    // buttontext: any;
    // image: any;
}

const boxVariants = {
    visible: {opacity: 1, scale: 1, x: 0, transition: {duration: 1}},
    hidden: {opacity: 0, scale: 0, x: 200}
}

const OrionDuoCard: React.FC<Props> = ({
                                           // title,
                                           text
                                           // buttontext,
                                           // image,
                                       }) => {

    const control = useAnimation();
    const [ref, inview] = useInView();

    useEffect(() => {
        if (inview) {
            control.start("visible")
        } else {
            control.start("hidden")
        }
    }, [control, inview])

    return (
        <>
            {/* <div className={styles['orionduo-bg']}> */}
            <div className={styles['img-orionduo']}>
                <Image
                    alt="image"
                    src={OrionDuo}
                />
            </div>
            <div className={styles[IsMobileDevice() ? 'orionduo-ellipse-mobile' : 'orionduo-ellipse']}>
                <CardGroup className={styles['home-cards']}>
                    <Card className={styles['orion-duo-card']}>
                        {/* <Card.Body>
                </Card.Body> */}
                        <Card.Body>
                            <div className={styles['orionduo-phone']}>
                                <Image src={orionduo_tablet} alt="image"/>
                            </div>
                        </Card.Body>

                        {/* <Card.Body> */}
                        {/* <div className={styles['orionduo-text']}> */}
                        <Card.Text className={styles['orionduo-text']}>
                            {text}
                            {/* Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu pellentesque viverra gravida */}
                        </Card.Text>
                        {/* </div> */}
                        {/* </Card.Body> */}

                        <Card.Body style={{paddingBottom: '0%'}}>
                            <div className={styles['orionduo-button']}>
                                <Image
                                    alt="image"
                                    src={learnMoreButton}
                                />
                                {/* <button className={styles['orion-duo-actual-button']}>Learn More</button> */}
                            </div>

                        </Card.Body>
                    </Card>
                </CardGroup>
            </div>
            {/* </div> */}
        </>
    );
};

export default OrionDuoCard;