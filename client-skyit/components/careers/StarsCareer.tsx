import React, { useState } from 'react';
import styles from "../imageCard/ImageCard.module.scss";
import Image from 'next/image';
import Stars from "../../public/assets/stars-career-page.svg";

const StarsCareer = () => {
	return(
		<>
			<div className={styles['stars-career']}>
				<Image 
				src={Stars}
				layout="fill"
				objectfit="contain"
				/>
			</div>
		</>
	);
};

export default StarsCareer;