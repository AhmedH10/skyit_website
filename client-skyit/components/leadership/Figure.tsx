import styles from './Leadership.module.css';
import React, { useEffect, useState } from 'react';

interface FigureProps {
  imageUrl: string;
  altText: string;
  name: string;
  description: string;
}

const vip = ["Hiba Badran", "Shahab Seyedi", "Lydia Pelchat", "Kai Badran", "Loka Badran", "Ori Badran"];

const Figure: React.FC<FigureProps> = ({ imageUrl, altText, name, description }) => {

  return (
    <figure className={styles.row}>
      <div className={styles.imageContainer}>
            {(() => {
                    if (vip.includes(name)) {
                        return (<div><img className={`${styles.desktopFigureImg} ${styles.bigImgFluid} ${styles.img1}`} src={imageUrl} alt={altText} />
                        <div className={styles.desktopCaptionContainer}>
                        <figcaption className={`${styles.desktopFigureCaption} ${styles.textWarning} ${styles.text1} ${styles.fwBold}`}>{name}</figcaption>
                        <figcaption className={`${styles.desktopFigureCaption} ${styles.textWarning} ${styles.text2}`}>{description}</figcaption>
                        </div></div>)
                    } else {
                        return (<div><img className={`${styles.desktopFigureImg} ${styles.bigImgFluid} ${styles.img2}`} sizes='80wv' src={imageUrl} alt={altText} />
                        <div className={styles.desktopCaptionContainer}>
                        <figcaption className={`${styles.desktopFigureCaption} ${styles.textWarning} ${styles.text1} ${styles.fwBold}`}>{name}</figcaption>
                        <figcaption className={`${styles.desktopFigureCaption} ${styles.textWarning} ${styles.text2}`}>{description}</figcaption>
                        </div></div>)
                    }
                }
            )()}
        </div>
    </figure>
  );

};

export default Figure;
