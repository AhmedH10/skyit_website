import { FC } from "react";
import { Card } from "react-bootstrap";
import { CardGroup } from "react-bootstrap";
import styles from "./ImageCard.module.scss";
import learnMoreButton from '../../public/assets/learn-more-button.svg'
import Image from "next/image";


interface ValuesProps {
  // image: any;
  value: string;
  // text: string;
}

const ValuesCardValues: FC<ValuesProps> = ({  value}) => {
  return (
    <>
      <Card className={styles["invisible-background"]}>
        {/* <Image alt="values-image" src={image} className={styles["promises-image"]}></Image> */}
        <h1 className={styles["promises-heading"]}>{value}</h1>
        {/* <p className={styles["promises-description"]}>{text}</p> */}
      </Card>
    </>
  );
};

interface Props {
  title: string;
  // image1: any;
  value1: string;
  // text1: string;
  // image2: any;
  value2: string;
  // text2: string;
  // image3: any;
  value3: string;
  buttontext: any;
  // text3: string;
}

const ValuesCard: FC<Props> = ({
  title,
  // image1,
  value1,
  // text1,
  // image2,
  value2,
  // text2,
  // image3,
  value3,
  // text3,
  buttontext
}) => {
  return (
    <>

        <div className={styles['promises-bg']}>
             <CardGroup className={styles['home-cards']}>
                    <Card className={styles['left']}>
                        <Card.Body>
                            <Card.Text className={styles['title-text']}>{title}</Card.Text>
                        </Card.Body>
                    </Card>
                </CardGroup>
            <CardGroup className={styles['promises-card']}>
                    <ValuesCardValues
                        {...{ value: value1 }}
                    />
                    <ValuesCardValues
                        {...{ value: value2 }}
                    />
                    <ValuesCardValues
                        {...{ value: value3}}
                    />
            </CardGroup>
            {/* <CardGroup> */}
              <Card.Body className={styles['promises-button']}>
                <Image 
                  alt="button text" 
                  src={buttontext} 
                  />
              </Card.Body>
            {/* </CardGroup> */}
        </div>
    </>
  );
};

export default ValuesCard;
