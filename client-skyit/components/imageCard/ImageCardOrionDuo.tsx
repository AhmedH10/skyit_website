import styles from "../imageCard/ImageCard.module.scss";
import Card from 'react-bootstrap/Card';
import CardGroup from 'react-bootstrap/CardGroup';
import Image from "next/image";
import Button from 'react-bootstrap/Button';
import {motion, useAnimation} from 'framer-motion';
import {useEffect, useState} from "react";
import { useRouter } from "next/router";
import {HashLink as Link} from "react-router-hash-link";
import {useInView} from "react-intersection-observer";
import learnMoreButton from '../../public/assets/learn-more-ang.png'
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
    const router = useRouter();

    const [screenWidth, setScreenWidth] = useState(375);

    useEffect(() => {
        if (inview) {
            control.start("visible")
        } else {
            control.start("hidden")
        }
    }, [control, inview])

    useEffect(() => {
        setScreenWidth(window.innerWidth);
        const handleResize = () => {
            console.log("duo record screen resizing to...", window.innerWidth);
            setScreenWidth(window.innerWidth);
        };

        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, [])

    const redirectToServices = () => {
        router.push("/services"+"#orionDuoSection")
    }

    return (
        <>
            {/* <div className={styles['orionduo-bg']}> */}
            <div className={styles[IsMobileDevice() ? 'img-orionduo-mobile' : 'img-orionduo']}>
                {
                    IsMobileDevice() ?
                        <Image
                            alt="image"
                            src={OrionDuo}
                            width={screenWidth * 0.5}
                            height={screenWidth * 0.5 * (333 / 704)}
                        />
                        :
                        <Image
                            alt="image"
                            src={OrionDuo}
                        />
                }
            </div>
            <div className={styles[IsMobileDevice() ? 'orionduo-ellipse-mobile' : 'orionduo-ellipse']}>
                <CardGroup className={styles[IsMobileDevice() ? 'home-cards-duo-mobile' : 'home-cards']}>
                    <Card className={styles['orion-duo-card']}>
                        {/* <Card.Body>
                </Card.Body> */}
                        <Card.Body>
                            {
                                IsMobileDevice() ?
                                    <div className={styles['orionduo-phone']}>
                                        <Image src={orionduo_tablet} alt="image"
                                               width={screenWidth * 0.7}
                                               height={screenWidth * 0.7 * (486 / 726)}/>
                                    </div>
                                    :
                                    <div className={styles['orionduo-phone']}>
                                        <Image src={orionduo_tablet} alt="image"/>
                                    </div>
                            }
                        </Card.Body>

                        {
                            IsMobileDevice() ?
                                <Card.Text className={styles['orionduo-text']}
                                           style={{width: screenWidth* 0.7, alignSelf: "center"}}>
                                    {text}
                                    {/* Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu pellentesque viverra gravida */}
                                </Card.Text>
                                :
                                <Card.Text className={styles['orionduo-text']}>
                                    {text}
                                    {/* Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu pellentesque viverra gravida */}
                                </Card.Text>
                        }

                        <Card.Body style={{paddingBottom: '0%'}}>
                            <div className={styles['orionduo-button']}>
                                <Image
                                    alt="image"
                                    src={learnMoreButton}
                                    onClick={redirectToServices}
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
