import React from 'react';
import styles from "./services.module.scss";
import Image from 'next/image';

interface Props {
    picture: any;
    text: string;
}

const rightCard: React.FC<Props> = ({ picture, text }) => {
    return (
        <div className={styles.rightCard}>
            <div className={styles.rightTitle}>
            <Image
                            alt="image"
                            src={picture}
                            width={200} // Specify the desired width in pixels
                            height={50} // Specify the desired height in pixels
                        />
            </div>
            <p className={styles.rightText}>{text}</p>
        </div>
    );
};

export default rightCard;
