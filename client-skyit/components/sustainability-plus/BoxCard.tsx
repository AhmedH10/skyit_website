import React from "react";
import { FC } from "react";
import styles from "../sustainability-plus/sustainplus.module.scss";
import Head from "next/head";

interface Props {
  title?: any;
  text?: any;
}

const BoxCard: FC<Props> = ({ title, text }) => {
  return (
    <>
    <Head>
      <link rel="stylesheet" href="https://fonts.googleapis.com/css?family=Inter"/>
    </Head>
      <div className={styles["box-card"]}>
        <div className={styles["title-div"]}>
          <h2 className={styles["title"]}>{title}</h2>
        </div>
        <div className={styles["text-div"]}>
          <p className={styles["text"]}>{text}</p>
        </div>
      </div>
    </>
  );
};

export default BoxCard;
