import { FC } from "react";
import { Card, Nav } from "react-bootstrap";
import styles from "./Leadership.module.css";
import Image from "next/image";

interface Props {
  image1: any;
  image2: any;
  title: string;
  text: string;
}

const LeadershipCard: FC<Props> = ({ image1, image2, title, text }) => {
  return (
    <>
      <Card className={styles["lead-body"]}>

         

      </Card>
    </>
  );
};

export default LeadershipCard;
