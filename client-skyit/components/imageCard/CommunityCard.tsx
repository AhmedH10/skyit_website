import { FC } from "react";
import Card from 'react-bootstrap/Card';
import styles from "./ImageCard.module.scss";
import Image from "next/image";
import Banner from "../shared/nav/Navigation_v2";

interface Props {
  image1: any;
  image2: any;
  image3: any;
  image4: any;
  title: string;
  text: string;
}

const CommunityCard: FC<Props> = ({ image1, image2, title, text}) => {
    return(
       <>
         <div className={styles["community-body"]}>

            <Banner {...Banner} />
            
            {/*<div className={styles["image-container"]}>

               <div className={styles["image-middle"]}>
                  <Image alt="Eclipse" src={image2} />
               </div>
               <div className={styles["image-middle2"]}>
                  <Image alt="Eclipse" src={image1} />
               </div>
    </div>*/}

            <div className={styles["image-text-overlay"]}>
               <h2 className={styles["community-title"]}>{title}</h2>
               <h2 className={styles["community-text"]}>SkyIT offers reliable, innovative aviation fleet services overcome modern challenges.</h2>
            </div>

         </div>
       </> 
    )
}

export default CommunityCard;