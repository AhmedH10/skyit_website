import styles from "../imageCard/ImageCard.module.scss";
import Card from 'react-bootstrap/Card';
import CardGroup from 'react-bootstrap/CardGroup';
import Image from "next/image";
import Button from 'react-bootstrap/Button';
import {motion, useAnimation} from 'framer-motion';
import { useEffect } from "react";
import { useInView } from "react-intersection-observer";
import learnMoreButton from '../../public/assets/Group 530 (1) (1).png'
import Footer from "../shared/footer/Footer";
import fillerText from "../../public/assets/Group 411 (1).png";
import KometRobot from "../../public/assets/Komet_Robot.png";
import KometPhone from "../../public/assets/komet_phone.png";
import KometTitle from "../../public/assets/image 61.png";
import komet_phone from "../../public/assets/Group 495.png"
import Head from "next/head";

interface Props {
    // title: any;
    text: any;
    // buttontext: any;
    // image: any;
}

const boxVariants = {
    visible: {opacity: 1, scale: 1, x:0, transition: {duration:1}},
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

    useEffect(()=> {
        if (inview) {
            control.start("visible")
        } 
        else {
            control.start("hidden")
        }
    }, [control, inview])
    return (    
        <>
        {/* <div className={styles['komet-bg']}> */}
            <div className={styles['komet-title']}>
                <Image 
                    src={KometTitle}
                    alt="title"
                />
            </div>

            <div className={styles['komet-ellipse']}>
            <CardGroup className={styles['home-cards']}>
                    <Card className={styles['left']}>
                    {/* <motion.div
                        className="box"
                        ref={ref}
                        variants={boxVariants}
                        initial="hidden"
                        animate={control}
                    > */}
                           <div className={styles['komet-images']}>
                            {
                                <Image 
                                    alt="image"
                                    src={komet_phone}/>
                            /* <Image 
                                alt="image" 
                                src={KometPhone}
                                className={styles['komet-phone']}
                            />
                            <Image
                                 alt="image" 
                                 src={KometRobot}
                                 className={styles['komet-robot']}
                            /> */}
                        </div>
                    {/* </motion.div> */}
                    </Card>
                    <Card className={styles['right']}>
                        {/* <Card.Body>
                            <div className={styles['komet-description']}>

                            {/* <motion.div
                                className="box"
                                ref={ref}
                                variants={boxVariants}
                                initial="hidden"
                                animate={control}
                                > */}
                                {/* <Card.Text className={styles['small-title']}>
                                    KOMET
                                </Card.Text> */}
                                {/* </motion.div> */}
                            
                            {/* </div>
                        </Card.Body> */}

                  <Card.Body>
                
                    <Card.Text className={styles['text']}>
                        {text}
                        {/* Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu pellentesque viverra gravida */}
                    </Card.Text>

                </Card.Body>
                        
                    <Card.Body>
                            {/* <motion.div
                                className="box"
                                ref={ref}
                                variants={boxVariants}
                                initial="hidden"
                                animate={control}
                                > */}

                                <div className={styles['komet-button']}>
                                    <Image 
                                      alt="image"
                                      src={ learnMoreButton }
                        
                                    />  

                                    {/* <button className={styles['komet-actual-button']}>Learn More</button> */}
                                    {/* <button className={styles['komet-actual-button']}>Learn More</button> */}
                                </div>
                                {/* </motion.div> */}
                    </Card.Body>
                    </Card>
                    </CardGroup>
                {/* <Footer/> */}
                <div className={styles['home-footer']}><Footer/></div>
            </div>
        {/* </div> */}
        </>
        
    );
};

export default KometCard;
