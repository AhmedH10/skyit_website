import Link from "next/link";
import styles from "../imageCard/ImageCard.module.scss";
import Card from 'react-bootstrap/Card';
import CardGroup from 'react-bootstrap/CardGroup';
import Image from "next/image";

interface Props{
  text: any,
  button: any,
}

const EmpowerCard: React.FC<Props> = ({ text, button }) => {
    return (
        <>
            <CardGroup className={styles['templ']}>
                <Card className={styles['info-card']}>
                    <Card className={styles['text-card']}>
                        <p>{text}</p>
                    </Card>
                    <a className={styles["button-card"]} type="button">
                      <Image src={button} alt="Button Image"/>
                    </a>
                </Card>
            </CardGroup>
        </> 
    );
};

export default EmpowerCard;