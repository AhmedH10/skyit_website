import React, { useState } from 'react';
import styles from "./Careers.module.scss";
import Image from 'next/image';
import Stars from "../../public/assets/stars-career-page.svg";

const StarsCareer = () => {
	return(
		<>
			<div className={styles['stars-career']}>
				<Image 
				alt="stars-background"
				src={Stars}
				layout="fill"
				objectFit="contain"
				/>
			</div>
		</>
	);
};

export default StarsCareer;