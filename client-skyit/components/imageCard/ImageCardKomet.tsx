import styles from "../imageCard/ImageCard.module.scss";
import Card from 'react-bootstrap/Card';
import CardGroup from 'react-bootstrap/CardGroup';
import Image from "next/image";
import { useRouter } from "next/router";
import Button from 'react-bootstrap/Button';
import {motion, useAnimation} from 'framer-motion';
import React, {useEffect, useState} from "react";
import {useInView} from "react-intersection-observer";
import learnMoreButton from '../../public/assets/learn_more_type1.png'
import Footer from "../shared/footer/Footer";
import fillerText from "../../public/assets/Group 411 (1).png";
import KometRobot from "../../public/assets/Komet_Robot.png";
import KometPhone from "../../public/assets/komet_phone.png";
import KometTitle from "../../public/assets/image 60 (2).png";
import komet_phone from "../../public/assets/Group 495.png"
import Head from "next/head";
import IsMobileDevice from "../shared/utils/mobile_util";
import orion_phone from "../../public/assets/Group 494.png";
import microsoft from "../../public/assets/microsoft_notice.png";
import {width} from "dom-helpers";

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

const KometCard: React.FC<Props> = ({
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
            console.log("komet record screen resizing to...", window.innerWidth);
            setScreenWidth(window.innerWidth);
        };

        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, [])

    const redirectToServices = () => {
        router.push("/services"+"#kometSection")
    }
    
    return (
        IsMobileDevice() ?
            <div>
                <div className={styles['komet-title']} style={{paddingTop: "20%"}}>
                    <Image
                        src={KometTitle}
                        alt="title"
                        height={screenWidth * 0.45 * (217 / 653)}
                        width={screenWidth * 0.45}
                    />
                </div>
                <div style={{ display: 'flex', flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <div style={{flex: 1, display: 'flex',  justifyContent: 'center', alignItems: 'center' }}>
                        <Image
                            alt="image"
                            src={komet_phone}
                            width={screenWidth * 0.6}
                            height={screenWidth * 0.6 * (381/434)}
                        />
                    </div>
                    <div style={{flex: 1, display: 'flex', flexDirection: 'column',  justifyContent: 'center', alignItems: 'center' }}>
                        <div style={{flex: 1, display: 'flex', flexDirection: 'column'}}>
                        <p className={styles['text-mobile']} style={{width:screenWidth * 0.45, alignSelf: 'flex-end', paddingTop: '20px'}}>
                                {text}
                                {/* Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu pellentesque viverra gravida */}
                            </p>
                        </div>
                        <div>
                            <Image
                                alt="image"
                                src={learnMoreButton}
                                height={screenWidth * 0.45 * (85/204)}
                                width={screenWidth * 0.45}
                                onClick={redirectToServices}
                            />
                        </div>
                    </div>
                </div>
                {/* <div className={styles['home-footer']}><Footer/></div> */}
            </div>
            :
            <>
                <div className={styles['komet-title']}>
                    <Image
                        src={KometTitle}
                        alt="title"
                    />
                </div>

                <div className={styles['komet-ellipse']}>
                    <CardGroup className={styles['home-cards']}>
                        <Card className={styles['left']}>
                            <div className={styles['komet-images']}>
                                {
                                    <Image
                                        alt="image"
                                        src={komet_phone}/>}
                            </div>
                        </Card>
                        <Card className={styles['right']}>

                            <Card.Body>

                                <Card.Text className={styles['text']}>
                                    {text}
                                    {/* Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu pellentesque viverra gravida */}
                                </Card.Text>

                            </Card.Body>

                            <Card.Body>
                                <div className={styles['komet-button']}>
                                    <Image
                                        alt="image"
                                        src={learnMoreButton}
                                        onClick={redirectToServices}
                                    />
                                </div>
                            </Card.Body>
                        </Card>
                    </CardGroup>
                    {/* <Footer/> */}
                    {/* <div className={styles['home-footer']}><Footer/></div> */}
                </div>
                {/* </div> */}
            </>
    );
};

export default KometCard;
