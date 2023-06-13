import React from "react";
import { FC } from "react";
import { Card, CardGroup } from "react-bootstrap";
import Head from "next/head";
import styles from "./Sustainability.module.scss";
import "../imageCard/ImageCard.module.scss";

interface Props {
    title?: any;
    text?: any;
  }


  const TitleCard: FC<Props> = ({ title, text }) => {

    return(<>
     <Head>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Inter"/>
     </Head>
    
    <Card className={styles['title-div']}>
        <div className={styles['page-title']}>
          {title}
        </div>
        <div className={styles['page-title-desc']}>
          {text}
        </div>
      </Card>

    </>)
  }

  export default TitleCard;