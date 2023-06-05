import styles from './Leadership.module.css';
import React, { useEffect, useState } from 'react';

interface FigureProps {
  imageUrl: string;
  altText: string;
  name: string;
  description: string;
}

const Figure: React.FC<FigureProps> = ({ imageUrl, altText, name, description }) => {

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
