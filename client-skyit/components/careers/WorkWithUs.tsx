import React, { useState } from 'react';
import JoinNowBtn from "../../public/assets/SkyIT Button_Variant.png";
import styles from "../imageCard/ImageCard.module.scss";
import Image from 'next/image';


const WorkWithUs = () => {
	return(
		<>
			<div className={styles.JoinFamily}>
				<div className={styles.JoinContent}>
					<div className={styles.JoinContentTitle}>
						<h2>Join the Family!</h2>
					</div>
					<div className={styles.blob}>
						<svg className={styles['vector']} width={400} height={322} viewBox="0 0 400 322" fill="none" xmlns="http://www.w3.org/2000/svg">
							<path fill-rule="evenodd" clip-rule="evenodd" d="M178.912 46.6386C219.815 53.0534 262.247 35.9051 297.955 56.8616C344.651 84.2675 408.016 122.488 399.165 175.904C390.118 230.493 310.375 230.749 264.109 261.101C234.034 280.831 214.565 315.636 178.912 320.395C138.985 325.725 95.4672 316.307 67.463 287.353C39.7616 258.713 46.5523 215.058 39.1602 175.904C28.5517 119.714 -26.3924 51.4067 15.586 12.5781C58.0278 -26.679 121.797 37.6813 178.912 46.6386Z" fill="url(#paint0_linear_430_5581)"/>
							<defs>
								<linearGradient id="paint0_linear_430_5581" x1="0" y1="160.906" x2="400" y2="160.906" gradientUnits="userSpaceOnUse">
								<stop stop-color="#29323C"/>
								<stop offset="1" stop-color="#485563"/>
							</linearGradient>
							</defs>
						</svg>
					</div>
					<div className={styles.JoinContentDescript}>
						<p>
							Here at the Global Business Consulting Services Group, we offer .... Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
							Aenean nulla donec in mauris maecenas at. Faucibus mattis orci, senectus dictum.
						</p>
					</div>
					<div className={styles['join-now-button']}>
						<Image
						 src={JoinNowBtn}
						 alt="Join Now"
						/>
					</div>
				</div>
			</div>
		</>	
	);
};


export default WorkWithUs