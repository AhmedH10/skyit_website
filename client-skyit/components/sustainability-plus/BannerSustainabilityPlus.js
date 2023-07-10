import React from 'react';
import Image from 'next/image';
import { useRouter } from "next/router";
import style from "./sustainplus.module.scss";
import styles from "./SustainabilityPlus.module.scss";
import arrow from "../../public/assets/page2-button.png";
// import bannerImage from "../../public/assets/Group 412.png"

const BannerSustainabilityPlus = (
    {
    title,
    subtitle,
    }
) => {
    
    const router = useRouter();

    return(
        <>
        <div className={styles['background-image']}>
            <div className={style["arrow-container"]}>
                <div className={style["arrow-div"]}>
                    <button className={style["image-button"]} onClick={() => router.push("/sustainability")}>
                        <Image src={arrow} alt="Button Image" style={{backgroundColor: "transparent"}}/>
                    </button>
                </div>
                <div className={style["page2-text"]}>
                    <p style={{color: "#CEE8FF", fontSize: '13px'}}>Page 2</p>
                </div>
            </div>
            <div className={styles['text']}>
                <h1 className={styles['title']}>{title}</h1>
                <p className={styles['subtitle']}>{subtitle}</p>
            </div>
        </div>
        </>
    )

}

export default BannerSustainabilityPlus;