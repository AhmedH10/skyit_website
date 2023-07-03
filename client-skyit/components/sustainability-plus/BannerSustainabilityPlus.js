import React from 'react';
import styles from "./SustainabilityPlus.module.scss";
// import bannerImage from "../../public/assets/Group 412.png"

const BannerSustainabilityPlus = (
    {
    title,
    subtitle,
    }
) => {

    return(
        <>
        <div className={styles['background-image']}>
            <div className={styles['container']}>
                    <div className={styles['text']}>
                        <h1 className={styles['title']}>{title}</h1>
                        <p className={styles['subtitle']}>{subtitle}</p>
                    </div>
            </div>
        </div>
        </>
    )

}

export default BannerSustainabilityPlus;