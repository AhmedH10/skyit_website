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
    <Carousel className={`${styles['caro-templ']} ${styles['carousel-indicators']}`} controls={false} indicators={true}>
        <Carousel.Item interval={2000} >
        <Image
            className="d-block w-100"
            src={imageOne}
            alt="CEO Hiba Badran with community"
        />
        </Carousel.Item>
        <Carousel.Item interval={2000}>
        <Image
            className="d-block w-100"
            src={imageTwo}
            alt="CEO Hiba Badran with school children"
        />
        </Carousel.Item>
    </Carousel>
    </>
  );
};

export default CarouselCard;
