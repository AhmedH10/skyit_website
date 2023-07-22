import React, {useState} from 'react';
import styles from "../imageCard/ImageCard.module.scss";
import Card from 'react-bootstrap/Card';
import CardGroup from 'react-bootstrap/CardGroup';
import Image from "next/image";
import {motion, useAnimation} from 'framer-motion';
import {useEffect} from "react";
import { useRouter } from 'next/router';
import {useInView} from "react-intersection-observer";
import Button from 'react-bootstrap/Button';
import learnMoreButton from '../../public/assets/learn-more-ang.png'
import microsoft from '../../public/assets/microsoft_notice.png';
import orion from "../../public/assets/orion.png";
// import orion_phone from "../../public/assets/Orion_phone.png";
import Orion_Robot from "../../public/assets/Orion-Robot.png";
import orion_font from "../../public/assets/orion_title.png";
import fillerText from "../../public/assets/Group 411 (1).png";
import orion_phone from "../../public/assets/Group 494.png";
import Head from 'next/head';
import IsMobileDevice from "../shared/utils/mobile_util";

const boxVariants = {
    visible: {opacity: 1, scale: 1, x: 0, transition: {duration: 1}},
    hidden: {opacity: 0, scale: 0, x: 200}
}

const microsoftVariant = {
    visible: {opacity: 1, scale: 1, x: 0, transition: {duration: 2}},
    hidden: {opacity: 0, scale: 0, x: 200}
}

interface Props {
    // servicesTitle: any;
    // title: any;
    text: any;
    // buttontext: any;
    // image: any;
}

const OrionCard: React.FC<Props> = ({
                                        // servicesTitle,
                                        // title,
                                        text
                                        // buttontext,
                                        // image,

                                    }) => {
    const control = useAnimation();
    const [ref, inview] = useInView();
    const [screenWidth, setScreenWidth] = useState(375);
    const router = useRouter();
                                    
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
            console.log("orion record screen resizing to...", window.innerWidth);
            setScreenWidth(window.innerWidth);
        };

        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, [])

    const redirectToServices = () => {
        router.push("/services"+"#orionSection")
    }

    return (
        <>
            {
                IsMobileDevice() ?
                    <div>
                        <div className={styles['orion-bg-mobile']}>
                            <div className={styles['orion-title-mobile']}>
                                <Image
                                    src={orion_font}
                                    alt='Image'
                                    height={screenWidth * 0.45 * (217 / 653)}
                                    width={screenWidth * 0.45}
                                />
                            </div>
                            <div style={{
                                display: 'flex',
                                marginTop: screenWidth * 0.05,
                                flex: 1,
                                justifyContent: 'center',
                                alignItems: 'center'
                            }}>
                                <div style={{flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
                                    <Image
                                        src={orion_phone}
                                        alt="phone"
                                        height={screenWidth * 0.45 * (521 / 369)}
                                        width={screenWidth * 0.45}
                                    />
                                </div>
                                <div style={{
                                    flex: 1,
                                    display: 'flex',
                                    flexDirection: 'column',
                                    justifyContent: 'center',
                                    alignItems: 'center'
                                }}>
                            <div style={{flex: 1, display: 'flex', flexDirection: 'column'}}>
                                        <p className={styles['text-mobile']} style={{
                                            width: screenWidth * 0.45,
                                            // fontSize: "xx-small",
                                            alignSelf: 'flex-end',
                                            paddingTop: '20px'
                                        }}>
                                            {text}
                                            {/* Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu pellentesque viverra gravida */}
                                        </p>
                                    </div>
                                    <div>
                                        <Image
                                            alt="image"
                                            src={learnMoreButton}
                                            //height={screenWidth * 0.45 * (85 / 204)}
                                            //width={screenWidth * 0.45}
                                            onClick={redirectToServices}
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className={styles['microsoft-logo-mobile']}>
                                <Image
                                    alt="image"
                                    src={microsoft}
                                    height={screenWidth * 0.65 * (45 / 535)}
                                    width={screenWidth * 0.65}
                                />
                            </div>
                        </div>
                    </div>
                    :
                    <div className={styles['orion-bg']}>
                        <div className={styles['orion-title']}>
                            <Image
                                src={orion_font}
                                alt='Image'
                            />
                        </div>
                        <CardGroup className={styles['home-cards']}>
                            <Card className={styles['left']}>
                                <Card.Body>
                                    {/** orion goes here*/}
                                    <div className={styles['orion-images']}>
                                        <Image
                                            src={orion_phone}
                                            alt="phone"
                                        />
                                    </div>
                                </Card.Body>
                            </Card>
                            <Card className={styles['right']}>
                                <Card.Body>
                                    <Card.Text className={styles['text']}>
                                        {text}
                                        {/* Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu pellentesque viverra gravida */}
                                    </Card.Text>

                                </Card.Body>
                                <Card.Body>
                                    <div className={styles['orion-button']}>
                                        <Image
                                            alt="image"
                                            src={learnMoreButton}
                                            onClick={redirectToServices}
                                        />
                                    </div>
                                </Card.Body>
                            </Card>
                        </CardGroup>
                        <div className={styles['microsoft-logo']}>
                            <Image
                                alt="image"
                                src={microsoft}
                            />
                        </div>
                    </div>
            }
        </>
    );
};

export default OrionCard;
