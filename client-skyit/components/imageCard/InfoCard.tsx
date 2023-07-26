import Link from "next/link";
import styles from "../imageCard/ImageCard.module.scss";
import Card from 'react-bootstrap/Card';
import CardGroup from 'react-bootstrap/CardGroup';
import {useRouter} from "next/router";
import { Button, Form, FloatingLabel, Container, Row, Col } from "react-bootstrap";
import Image from "next/image";

interface Props{
  text: any,
  button: any,
}

const EmpowerCard: React.FC<Props> = ({ text, button }) => {
    const router = useRouter();

    const goToEmpoweredFutures = () => {
        router.push("https://www.empoweredfutures.ca/");
      }

    return (
        <>
            <CardGroup className={styles['templ']}>
                <Card className={styles['info-card']} style={{background: 'transparent', border: 'none'}}>
                    <Card className={styles['text-card']}>
                        <p>{text}</p>
                    </Card>
                    <div className={styles['buttonContainer']}>
                      <a href="https://www.empoweredfutures.ca/"
                      target="_blank" rel="noopener noreferrer">
                        <Button style={{background: 'transparent', border: 'none', justifyContent: 'center'}}>
                            <img className={styles['btn']} src="https://i.ibb.co/RPgxLkJ/button-2.png" alt="Button Image"/>
                        </Button>
                      </a>
                    </div>
                </Card>
            </CardGroup>
        </>
    );
};

export default EmpowerCard;
