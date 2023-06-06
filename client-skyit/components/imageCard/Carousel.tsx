import Link from "next/link";
import styles from "../imageCard/ImageCard.module.scss";
import Carousel from 'react-bootstrap/Carousel';
import Image from "next/image";

interface Props {
    imageOne: any;
    imageTwo: any;
    //imageThree: any
}

const CarouselCard: React.FC<Props> = ({
    imageOne,
    imageTwo,
    //imageThree,
}) => {
    return (
        <>
        <div className={styles['templ']}>
        <Carousel className={styles['caro-templ']}>
            <Carousel.Item interval={1000}>
            {/*
            <Image
                className="d-block w-100"
                src={ imageOne }
                alt="team fist bump image slider"
            />
            */}
            <Image 
                className="d-block w-100"
                src={ imageOne }
                alt="CEO Hiba Badran with community"
            />
                
            </Carousel.Item>
            <Carousel.Item interval={1000}>
            <Image
                className="d-block w-100"
                src={ imageTwo }
                alt="CEO Hiba Badran with school children"
            />
            </Carousel.Item>
            {/*
            <Carousel.Item interval={1000}>
            <Image
                className="d-block w-100"
                src={ imageThree }
                alt="team in a sprint meeting image slider3"
            />
            </Carousel.Item>
            */}
        </Carousel>
        </div>
        </>
    );
};

export default CarouselCard;