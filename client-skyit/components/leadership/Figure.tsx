import React from 'react';
import styles from './Leadership.module.css';

interface FigureProps {
  imageUrl: string;
  altText: string;
  name: string;
  description: string;
}

const Figure: React.FC<FigureProps> = ({ imageUrl, altText, name, description }) => {
  return (
    <figure className={styles.col}>
      <img className={`${styles.figureImg} ${styles.imgFluid}`} src={imageUrl} alt={altText} />
      <figcaption className={`${styles.figureCaption} ${styles.textWarning} ${styles.text1} ${styles.fwBold}`}>{name}</figcaption>
      <figcaption className={`${styles.figureCaption} ${styles.textWarning} ${styles.text2}`}>{description}</figcaption>
    </figure>
  );
};

export default Figure;
