import React from "react";
import styles from "./services.module.scss";
import Image from "next/image";
import {
  Button,
  Form,
  FloatingLabel,
  Container,
  Row,
  Col,
} from "react-bootstrap";
import connect from "../../public/assets/ConnectWithUsToday.png";
import kometB from "../../public/assets/TakemeToKomet.png";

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
      

      <ul style={{ float: "right", display: "block" }}>
        {Boolean(orionT) ? (
          orion.items.map((task) => <li key={task.id}>{task.each}</li>)
        ) : (
          <div></div>
        )}
      </ul>
      {/* <Button style={{background: 'red', border: 'none'}}>
                        <Image className={styles['btnK']} src={connect} alt="Button Image" />
                    </Button>

        <div className={styles.btnK}>
                {Boolean(komet) ? 
                        (<Button style={{background: 'transparent', border: 'none'}}>
                            <Image className={styles['btnK']} src={kometB} alt="Button Image" />
                        </Button>) : (
                            <div></div>
                        )
                    }
            </div>  */}

      {/* <div className={styles.btn}>
                {Boolean(orionT) ? 
                    (<Button style={{background: 'transparent', border: 'none'}}>
                        <Image className={styles['btn']} src={connect} alt="Button Image" />
                    </Button>) : (
                        <span></span>
                    )
                }
            </div>

            <div className={styles.btnK}>
                {Boolean(komet) ? 
                        (<Button style={{background: 'transparent', border: 'none'}}>
                            <Image className={styles['btnK']} src={kometB} alt="Button Image" />
                        </Button>) : (
                            <div></div>
                        )
                    }
            </div> */}
    </div>
  );
};

export default rightCard;
