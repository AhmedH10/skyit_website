import React from "react";
import styles from "./services.module.scss";
import Image from "next/image";
import Link from "next/link";
import {
  Button,
  Form,
  FloatingLabel,
  Container,
  Row,
  Col,
} from "react-bootstrap";
import connect from "../../public/assets/ConnectWithUsToday.png";
import kometB from "../../public/assets/TakemeToKomet (2).png";
import { Right } from "react-bootstrap/lib/Media";

interface Props {
  picture: any;
  text: string;
  orionT: boolean;
  komet: boolean;
}

const rightCard: React.FC<Props> = ({ picture, text, orionT, komet }) => {
  const orion = {
    items: [
      {
        id: 1,
        each: "Private Jet Management",
      },
      {
        id: 2,
        each: "Drone Fleet Management",
      },
      {
        id: 3,
        each: "Aircraft Management",
      },
      {
        id: 4,
        each: "Aviation Asset Management",
      },
    ],
  };
  return (
    <div className={styles.rightCard}>
      <div className={styles.rightTitle}>
        <Image
          alt="image"
          src={picture}
          width={200} // Specify the desired width in pixels
          height={50} // Specify the desired height in pixels
        />
      </div>

      <p className={styles.rightText}>{text}</p>

      <div>
        <ul style={{ display: "block", float: "right" }}>
          {Boolean(orionT) ? (
            orion.items.map((task) => <li key={task.id}>{task.each}</li>)
          ) : (
            <div></div>
          )}
        </ul>
      </div>
      <div style={{ clear: "both" }}></div>

      {Boolean(orionT) ? (
        <div className={styles.wrap}>
            
          <div className={styles.btn}>
          <Link href="/contact-us">
            <Button style={{ background: "transparent", border: "none" }}>
              <Image src={connect} alt="Button Image" />
            </Button>
            </Link>
          </div>
          
        </div>
      ) : (
        <span></span>
      )}

      {Boolean(komet) ? (
        <div className={styles.wrap}>
          <div className={styles.btnK}>
            <Button style={{ background: "transparent", border: "none" }}>
              <Image src={kometB} alt="Button Image" />
            </Button>
          </div>
        </div>
      ) : (
        <div></div>
      )}
    </div>
  );
};

export default rightCard;
