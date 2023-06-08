import React from "react";
import { FC } from "react";
import styles from "../sustainability/Sustainability.module.scss";
import { Card } from "react-bootstrap";

interface leftProp {
  title?: any;
  text?: any;
}

const RightCard: FC<leftProp> = ({ title, text }) => {
  return (
    <>   
      <Card className={styles["right-div"]}>
        <div className={styles["title-card"]}>
          <h2 className={styles["title"]}>{title}</h2>
        </div>
        <div className={styles["text-card"]}>
          <p className={styles["text"]}>{text}</p>
        </div>
      </Card>
    </>
  );
};

export default RightCard;
