import React from 'react';
import styles from "./services.module.scss";

interface Props {
    title: string;
    text: string;
}

const leftCard: React.FC<Props> = ({ title, text }) => {
    return (
        <div className={styles.leftCard}>
            <h1 className={styles.leftTitle}>{title}</h1>
            <p className={styles.leftText}>{text}</p>
        </div>
    );
};

export default leftCard;
