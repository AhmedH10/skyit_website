import React from 'react';
import Image from "next/image";
import style from './buttonBox.module.scss';

// import backgroundImage from '../../public/assets/Rect1.png';

interface ButtonCareer {
    buttonText: any;
    buttonIcon: any;
    textSize: string,
    iconHeight: string,
    iconWidth: string,
    buttonHeight: string,
    buttonWidth: string
    leftMargin: string,
    rightMargin: string,
    innerMargin: string
}

const ButtonCareerComponent: React.FC<ButtonCareer> = (
    {
        buttonText,
        buttonIcon,
        textSize = '14px',
        iconHeight = '18px',
        iconWidth = '16px',
        buttonHeight = '42px',
        buttonWidth = '176px',
        leftMargin = '0',
        rightMargin = '0',
        innerMargin = '6px'
    }
) => {
    const buttonSize = {
        width: buttonWidth,
        height: buttonHeight,
        fontSize: textSize,
        color: 'white',
        leftMargin: leftMargin,
        rightMargin: rightMargin
    };
    const styles = {
        icon: {
            marginRight: '10px'
        }
    };

    return (
        <button className={style.box} style={buttonSize}>
            <Image width={iconWidth} height={iconHeight} style={styles.icon} src={buttonIcon}></Image>
            <div style={{width: innerMargin}}></div>
            {buttonText}
        </button>
    );
};

export default ButtonCareerComponent;
