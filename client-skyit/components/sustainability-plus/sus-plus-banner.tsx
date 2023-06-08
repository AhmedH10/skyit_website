import React from "react";
import styles from "./SusPlusCard.module.scss"
import Image from "next/image";
import Navigation from "../shared/nav/Navigation_v2";
import SusPlusImage from "../../public/assets/sustainability_plus_title_bg_large.png";


const SusPlusBanner = () => {
    return(<>
       <Navigation/>
        <div className={styles['sky-background']}>
            <div className={styles['banner']}>
                <div className={styles['page-title']}>
                     Sustainability+
                </div>
                <div className={styles['page-title-desc']}>
                    The focus areas of our responsibility framework  go hand in hand with the vision and purpose of our leadership.
                </div>
            </div>
        </div>
    </>)
}

export default SusPlusBanner;