import React, { useState } from 'react';
import styles from "../imageCard/ImageCard.module.scss";
import Card from 'react-bootstrap/Card';
import CardGroup from 'react-bootstrap/CardGroup';
import Image from "next/image";
import {motion, useAnimation} from 'framer-motion';
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";
import Button from 'react-bootstrap/Button';
import learnMoreButton from '../../public/assets/updated_button.png'
import microsoft from '../../public/assets/microsoft_notice.png';
import orion from "../../public/assets/orion.png";
// import orion_phone from "../../public/assets/Orion_phone.png";
import Orion_Robot from "../../public/assets/Orion-Robot.png";
import orion_font from "../../public/assets/Orion_Font.png";
import fillerText from "../../public/assets/Group 411 (1).png";
import orion_phone from "../../public/assets/Orion_Phone__2_-removebg-preview.png"
import Head from 'next/head';

const boxVariants = {
    visible: {opacity: 1, scale: 1, x:0, transition: {duration:1}},
    hidden: {opacity: 0, scale: 0, x: 200}
}

const microsoftVariant = {
    visible: {opacity: 1, scale: 1, x:0, transition: {duration:2}},
    hidden: {opacity: 0, scale: 0, x: 200}
}
interface Props {
    // servicesTitle: any;
    // title: any;
    // text: any;
    // buttontext: any;
    // image: any;
}

const OrionCard: React.FC<Props> = ({
    // servicesTitle,
    // title,
    // text,
    // buttontext,
    // image,
    
}) => {
    const control = useAnimation();
    const [ref, inview] = useInView();

    useEffect(()=> {
        if (inview) {
            control.start("visible")
        }
        else{
            control.start("hidden")
        }
    }, [control, inview])
    
    return (
        <>
        <div className={styles['orion-bg']}>
            {/* <Card.Text className={styles['orion-title']}>
                {servicesTitle}  
            </Card.Text> */}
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
                                {/* <div className={styles['orion-image']}>
                                    <Image 
                                        alt="image"
                                        src={ orion } 
                                        />
                                </div> */}
                            <div className={styles['orion-images']}>
                                <Image
                                    src={orion_phone}
                                    alt="phone"
                                />
                                {/* <Image alt="image" src={orion_phone} className={styles['orion-phone']}/>
                                <Image alt="image" src={Orion_Robot} className={styles['orion-robot']}/> */}
                            </div>
                        </Card.Body>
                    </Card>
                    <Card className={styles['right']}>
                        {/* <motion.div
                           className="box"
                           ref={ref}
                           variants={boxVariants}
                           initial="hidden"
                           animate={control}
                        > */}
                            {/* <Card.Body> */}
                        {/* <Card.Text className={styles['orion-title']}>  
                            ORION
                        </Card.Text> */}
                
                    {/* <Card.Text className={styles['text']}>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu pellentesque viverra gravida
                    </Card.Text> */}

                {/* </Card.Body> */}

                    {/* <Card.Body>
                        <div className={styles['orion-filler-text']}>
                            <Image
                                src={fillerText}
                                alt="Image"
                            />
                        </div>
                    </Card.Body> */}
                    <Card.Body>
                        <div className={styles['orion-button']}>
                          <Image 
                             alt="image"
                             src={learnMoreButton }
                            />
                        </div>
                    </Card.Body>
                    {/* <Card.Body>     
                    <div className={styles['microsoft-logo']}>
                        <Image 
                            alt="image"
                            src={ microsoft }
                        />
                    </div>
                </Card.Body> */}
                {/* </motion.div> */}
                    </Card>
                </CardGroup>
            <div className={styles['microsoft-logo']}>
                    <Image 
                        alt="image"
                        src={ microsoft }
                    />
            </div>
        </div>
        </>
    );
};

export default OrionCard;
