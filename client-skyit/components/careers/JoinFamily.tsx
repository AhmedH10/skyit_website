import React, { useState } from 'react';
import styles from "./Careers.module.scss";
import OriPic from "../../public/assets/Ori-Badran.png";
import MoonPic from "../../public/assets/moon.png";
import Image from 'next/image';

const JoinFamily = () => {
	return(
		<>
			<div className={styles.WorkWithUs}>
				<div className={styles.WorkWithEle}>
					{/*
					<div className={styles.MoonStyle}>
						<Image
						  src={MoonPic}
						  alt="moon"
						/>
					</div>
					*/}
					<div className={styles.WhyWork}>
						<h3>Why Work With Us</h3>
						<p>
							Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget praesent diam, eget dui sem feugiat eu egestas. 
							Adipiscing venenatis placerat lectus maecenas odio. Risus felis donec vulputate mollis quis arcu pellentesque viverra gravida. 
							Rhoncus, egestas egestas et elit donec orci.
						</p>
					</div>
				</div>
				<div className={styles.OriImage}>
					<Image 
					 height={368.49}
					 width={411.84}
					 src={OriPic} 
					 alt="Ori Badran"
					/>
				</div>
			</div>
		</>
	);
};

export default JoinFamily;