import React, { useState } from 'react';
import styles from "../imageCard/ImageCard.module.scss";
import Card from 'react-bootstrap/Card';
import CardGroup from 'react-bootstrap/CardGroup';
import Image from "next/image";
import {motion, useAnimation} from 'framer-motion';
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";
import Button from 'react-bootstrap/Button';
import learnMoreButton from '../../public/assets/learn-more-button.png'
import microsoft from '../../public/assets/microsoft_notice.png';
import orion from "../../public/assets/orion.png";
import orion_phone from "../../public/assets/orion_phone.png";
import Orion_Robot from "../../public/assets/Orion-Robot.png";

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
    }, [control, inview])
    
    return (
        <div className={styles['orion-bg']}>
            {/* <Card.Text className={styles['orion-title']}>
                {servicesTitle}  
            </Card.Text> */}
            <CardGroup className={styles['home-cards']}>
                    <Card className={styles['left']}>
                         <Card.Body>
                                {/** orion goes here*/}
                                <div className={styles['orion-image']}>
                                    <Image 
                                        alt="image"
                                        src={ orion } 
                                        />
                                </div>
                        </Card.Body>
                    </Card>
                    <Card className={styles['right']}>
                        <Card.Body>

                            <motion.div
                                className="box"
                                ref={ref}
                                variants={boxVariants}
                                initial="hidden"
                                animate={control}
                            >
                                <Card.Text style={{marginTop: '100px'}} className={styles['small-title']}>  
                                    ORION
                                </Card.Text>
                            </motion.div>
                            
                            <motion.div
                                className="box"
                                ref={ref}
                                variants={boxVariants}
                                initial="hidden"
                                animate={control}
                            >
                            <Card.Text className={styles['text']}>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu pellentesque viverra gravida
                            </Card.Text>
                            </motion.div>

                        </Card.Body>
                        <Card.Body>   
                        <motion.div
                                className="box"
                                ref={ref}
                                variants={boxVariants}
                                initial="hidden"
                                animate={control}
                            >    
                            <div className={styles['microsoft-logo']}>
                                <Image 
                                    alt="image"
                                    src={ microsoft }
                                />
                            </div>
                            </motion.div>
                        </Card.Body>
                        <Card.Body>
                            <motion.div
                                className="box"
                                ref={ref}
                                variants={boxVariants}
                                initial="hidden"
                                animate={control}
                            >   
                                <div className={styles['orion-button']}>
                                  <Image 
                                     alt="image"
                                     src={learnMoreButton }
                                    />
                            </div>
                            </motion.div>
                        </Card.Body>
                        <Card.Body>
                            <motion.div
                                className="box"
                                ref={ref}
                                variants={boxVariants}
                                initial="hidden"
                                animate={control}
                            > 
                                <div className={styles['orion-images']}>
                                    <Image alt="image" src={Orion_Robot} />
                                    <Image alt="image" src={orion_phone} />
                                </div>
                            </motion.div>
                        </Card.Body>
                    </Card>
                </CardGroup>
        </div>
    );
};

export default OrionCard;
