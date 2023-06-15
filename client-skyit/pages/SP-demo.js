import React from "react";
import styles from "../components/sustainability-plus/SustainabilityPlus.module.scss";
import Navigation from "../components/shared/nav/Navigation_v2";
import BannerSustainabilityPlus from "../components/sustainability-plus/BannerSustainabilityPlus";

const sustainabilityplus = () => {

    const Title = {
        title: "Sustainability +",
        subtitle: "The focus areas of our responsibility framework go hand in hand with the vision and purpose of our leadership."
    }

    return (
        <>
            <div className={styles['backdrop']}>
                <div className={styles['nav']}>
                    <Navigation />
                </div>
                <div className={styles['titlePortion']}>
                    <BannerSustainabilityPlus {...Title}/>
                </div>
            </div>
        </>
    )
  }
  
  export default sustainabilityplus;