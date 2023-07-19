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
<<<<<<< HEAD
                    <div className={styles['buttonContainer']}>
                        <Button style={{background: 'transparent', border: 'none', justifyContent: 'center'}}>
                            <img className={styles['btn']} src="https://i.ibb.co/RPgxLkJ/button-2.png" alt="Button Image"/>
=======
                    <div className="buttonContainer text-center">
                        <Button style={{background: 'transparent', border: 'none', cursor: 'pointer'}} onClick={goToEmpoweredFutures}>
                            <img className={styles['btn']} src='https://www.linkpicture.com/q/button_12.png' alt="Button Image" />
>>>>>>> 7b94c1a2e994d2d15abb9423bc43077b3519ede2
                        </Button>
                    </div>
                </Card>
            </CardGroup>
        </>
    );
};

export default EmpowerCard;
