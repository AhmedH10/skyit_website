import Link from "next/link";
import styles from "../imageCard/ImageCard.module.scss";
import Card from 'react-bootstrap/Card';
import CardGroup from 'react-bootstrap/CardGroup';
import { Button, Form, FloatingLabel, Container, Row, Col } from "react-bootstrap";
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
                    <div className="buttonContainer text-center">
                        <Button 
                            className="btn " 
                            variant="" type="submit" 
                            style={{ 
                            border: "1.4px solid rgba( 255, 255, 255, 0.18 )",                     
                            boxShadow: "0 8px 32px 0 rgba( 31, 38, 135, 0.37 )",
                            background: "linear-gradient(to right, gray, black)",
                            width: "150px", 
                            fontSize: "1.5rem", 
                            fontWeight: "500", 
                            color: "white",
                            marginBottom: "15%", 
                            marginTop: "5%",
                            borderRadius: "10px",
                            fontFamily: "Inter"
                            }}
                            >
                            Join Now
                        </Button>
                    </div>
                </Card>
            </CardGroup>
        </> 
    );
};

export default EmpowerCard;