import React from 'react';
import styles from "./services.module.scss";
import Image from 'next/image';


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
        </div>
    );
};

export default leftCard;
