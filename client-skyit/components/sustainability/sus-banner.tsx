import React from "react";
import styles from "../sustainability/Sustainability.module.scss";
import Navigation_v2 from "../shared/nav/Navigation_v2";
import EarthImage from "../../public/assets/Earth.png";
import Image from "next/image";

const SusBanner = () => {
  return (
    <>
      
        
     <Navigation_v2 />
     <div className={styles["earth-background"]}>
     <Image className={styles["cover-image"]}
          src={EarthImage}
          alt="Earth" />
      </div>
        
        
    </>
  );
};

export default SusBanner;