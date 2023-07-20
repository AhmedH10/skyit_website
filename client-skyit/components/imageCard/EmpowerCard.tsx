import Link from "next/link";
import styles from "../imageCard/ImageCard.module.scss";
import Card from 'react-bootstrap/Card';
import CardGroup from 'react-bootstrap/CardGroup';
import Image from "next/image";

interface Props{
    astro?: any,
    logo: any,
}

const EmpowerCard: React.FC<Props> = ({ astro, logo }) => {
    return (
        <>
            <CardGroup className={styles['templ']}>
                <Card className={styles['empower-card']} style={{marginTop: '30%'}}>
                    {/*
                    <Card className={styles['astronaut']}>
                        <Image
                        alt="image"
                        src={ astro }
                        />
                    </Card>
                    */}
                    <Card className={styles['empower-logo']}>
                        <a href="https://www.empoweredfutures.ca/"
                        target="_blank" rel="noopener noreferrer">
                          <Image className={styles['right-pic']}
                          alt="image"
                          src={ logo }
                          />
                        </a>
                    </Card>
                </Card>
            </CardGroup>
        </>
    );
};

export default EmpowerCard;
