import styles from './Leadership.module.css';
import React, { useEffect, useState } from 'react';

interface FigureProps {
  imageUrl: string;
  altText: string;
  name: string;
  description: string;
  isImgLeft?: boolean;
  arcEllipse?: any;
}

const Figure: React.FC<FigureProps> = ({ imageUrl, altText, name, description, isImgLeft, arcEllipse }) => {
  const [isSmallScreen, setIsSmallScreen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsSmallScreen(window.innerWidth <= 600); // Adjust the breakpoint value as needed
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // Check initial window size on component mount

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  

  if (isSmallScreen) {
    const imgAlignment = isImgLeft ? styles.imgLeft : styles.imgRight;
    //mobile figure
    return (
      <figure className={styles.col}>
        <div className={styles.mobileFigureContent}>
          <div className={imgAlignment}>
            <img className={`${styles.mobileFigureImg} ${styles.mobileImgFluid} ${styles.mobileImage}`} src={imageUrl} alt={altText} />
          </div>
          <div className={styles.mobileCaptionContainer} style={isImgLeft ? {} : { marginLeft: '-1rem'}}>
            <figcaption className={`${styles.mobileFigureCaption} ${styles.textWarning} ${styles.mobileText1} ${styles.fwBold}`}>{name}</figcaption>
            <figcaption className={`${styles.mobileFigureCaption} ${styles.textWarning} ${styles.mobileText2}`}>{description}</figcaption>
          </div>
        </div>
        <div className={styles.arcContainer}>
          <img className={styles.arc} src={arcEllipse} alt={altText} />
        </div>
      </figure>
    );
  }
  //desktop figure
  return (
    <figure className={styles.row}>
      <div className={styles.imageContainer}>
        <img className={`${styles.desktopFigureImg} ${styles.bigImgFluid}`} src={imageUrl} alt={altText} />
        <div className={styles.desktopCaptionContainer}>
          <figcaption className={`${styles.desktopFigureCaption} ${styles.textWarning} ${styles.text1} ${styles.fwBold}`}>{name}</figcaption>
          <figcaption className={`${styles.desktopFigureCaption} ${styles.textWarning} ${styles.text2}`}>{description}</figcaption>
        </div>
        </div>
    </figure>
  );
  
};

export default Figure;
