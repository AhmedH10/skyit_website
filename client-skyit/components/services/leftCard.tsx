import React from 'react';
import styles from "./services.module.scss";
import Image from 'next/image';
import { Button, Form, FloatingLabel, Container, Row, Col } from "react-bootstrap";
import getStarted from "../../public/assets/GetStartedToday (1).png";
import { get } from 'http';

interface Props {
    text: string;
    picture: any;
}

const leftCard: React.FC<Props> = ({ picture, text }) => {
    return (
        <div className={styles.leftCard}>
            <Image
                            alt="image"
                            src={picture}
                            width={200} // Specify the desired width in pixels
                            height={100} // Specify the desired height in pixels
                        />
            
            <p className={styles.leftText}>{text}</p>

            <div className={styles.btnOD}>
                <Button style={{background: 'transparent', border: 'none'}}>
                    <Image className={styles['btnOD']} src={getStarted} alt="Button Image" />
                </Button>
            </div>
        </div>
    );
};

export default leftCard;
