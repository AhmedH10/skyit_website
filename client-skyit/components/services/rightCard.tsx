import React from 'react';
import styles from "./services.module.scss";

interface Props {
    title: string;
    text: string;
}

const rightCard: React.FC<Props> = ({ title, text }) => {
    return (
        <div className={styles.rightCard}>
            <h1 className={styles.rightTitle}>{title}</h1>
            <p className={styles.rightText}>{text}</p>
        </div>
    );
};

export default rightCard;
